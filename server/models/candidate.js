const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();

const STATUSES = ['new', 'vetting', 'interview', 'offer', 'hired', 'rejected'];
const STATUS_FLOW = {
  new: ['vetting', 'rejected'],
  vetting: ['interview', 'rejected'],
  interview: ['offer', 'rejected'],
  offer: ['hired', 'rejected'],
  hired: [],
  rejected: []
};

const dbPath = process.env.SQLITE_PATH || path.join(__dirname, '..', 'data', 'candidates.sqlite');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS candidates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      role TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      createdAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function handleRun(err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function validateCandidate(input, { partial = false } = {}) {
  const errors = [];
  const candidate = {};

  if (!partial || input.name !== undefined) {
    candidate.name = String(input.name || '').trim();
    if (!candidate.name) errors.push('Name is required.');
  }

  if (!partial || input.email !== undefined) {
    candidate.email = String(input.email || '').trim().toLowerCase();
    if (!candidate.email) errors.push('Email is required.');
  }

  if (!partial || input.role !== undefined) {
    candidate.role = String(input.role || '').trim();
    if (!candidate.role) errors.push('Role is required.');
  }

  if (input.phone !== undefined) candidate.phone = String(input.phone || '').trim();

  if (input.status !== undefined) {
    candidate.status = String(input.status || '').trim().toLowerCase();
    if (!STATUSES.includes(candidate.status)) errors.push('Status is invalid.');
  } else if (!partial) {
    candidate.status = 'new';
  }

  return { candidate, errors };
}

function canTransition(fromStatus, toStatus) {
  if (fromStatus === toStatus) return true;
  return STATUS_FLOW[fromStatus]?.includes(toStatus);
}

async function listCandidates(filters = {}) {
  const where = [];
  const params = [];

  if (filters.role) {
    where.push('role = ?');
    params.push(filters.role);
  }

  if (filters.status) {
    where.push('status = ?');
    params.push(filters.status);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  return all(`SELECT * FROM candidates ${whereSql} ORDER BY createdAt DESC, id DESC`, params);
}

async function findCandidate(id) {
  return get('SELECT * FROM candidates WHERE id = ?', [id]);
}

async function createCandidate(input) {
  const { candidate, errors } = validateCandidate(input);
  if (errors.length) {
    const error = new Error(errors.join(' '));
    error.statusCode = 400;
    throw error;
  }

  const result = await run(
    `INSERT INTO candidates (name, email, phone, role, status)
     VALUES (?, ?, ?, ?, ?)`,
    [candidate.name, candidate.email, candidate.phone || null, candidate.role, candidate.status]
  );

  return findCandidate(result.id);
}

async function updateCandidate(id, input) {
  const existing = await findCandidate(id);
  if (!existing) return null;

  const { candidate, errors } = validateCandidate(input, { partial: true });
  if (candidate.status && !canTransition(existing.status, candidate.status)) {
    errors.push(`Cannot move status from ${existing.status} to ${candidate.status}.`);
  }

  if (errors.length) {
    const error = new Error(errors.join(' '));
    error.statusCode = 400;
    throw error;
  }

  const fields = Object.keys(candidate);
  if (!fields.length) return existing;

  const assignments = fields.map((field) => `${field} = ?`);
  const values = fields.map((field) => candidate[field] || null);

  await run(
    `UPDATE candidates
     SET ${assignments.join(', ')}, updatedAt = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [...values, id]
  );

  return findCandidate(id);
}

async function deleteCandidate(id) {
  const result = await run('DELETE FROM candidates WHERE id = ?', [id]);
  return result.changes > 0;
}

module.exports = {
  STATUSES,
  listCandidates,
  findCandidate,
  createCandidate,
  updateCandidate,
  deleteCandidate
};
