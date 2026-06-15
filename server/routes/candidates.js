const express = require('express');
const {
  STATUSES,
  listCandidates,
  findCandidate,
  createCandidate,
  updateCandidate,
  deleteCandidate
} = require('../models/candidate');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { role, status } = req.query;

    if (status && !STATUSES.includes(status)) {
      return res.status(400).json({ error: 'Status filter is invalid.' });
    }

    const candidates = await listCandidates({ role, status });
    res.json(candidates);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const candidate = await findCandidate(req.params.id);
    if (!candidate) return res.status(404).json({ error: 'Candidate not found.' });
    res.json(candidate);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const candidate = await createCandidate(req.body);
    res.status(201).json(candidate);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  try {
    const candidate = await updateCandidate(req.params.id, req.body);
    if (!candidate) return res.status(404).json({ error: 'Candidate not found.' });
    res.json(candidate);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await deleteCandidate(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Candidate not found.' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
