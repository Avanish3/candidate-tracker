import React from 'react'

const STATUS_FLOW = {
  new: ['vetting', 'rejected'],
  vetting: ['interview', 'rejected'],
  interview: ['offer', 'rejected'],
  offer: ['hired', 'rejected'],
  hired: [],
  rejected: []
}

function formatStatus(status) {
  return status.charAt(0).toUpperCase() + status.slice(1)
}

function CandidateList({ candidates, onUpdate, onDelete }) {
  if (candidates.length === 0) {
    return <div className="empty-state">No candidates found</div>
  }

  return (
    <div className="candidate-list">
      {candidates.map((candidate) => {
        const nextStatuses = STATUS_FLOW[candidate.status] || []

        return (
          <article key={candidate.id} className="candidate-card">
            <div className="candidate-info">
              <div className="candidate-title">
                <h2>{candidate.name}</h2>
                <span className={`status-badge status-${candidate.status}`}>
                  {formatStatus(candidate.status)}
                </span>
              </div>
              <p>{candidate.email}</p>
              <p>{candidate.phone || 'No phone provided'}</p>
              <span className="role">{candidate.role}</span>
            </div>

            <div className="candidate-actions">
              <select
                value=""
                onChange={(e) => onUpdate(candidate.id, { status: e.target.value })}
                disabled={nextStatuses.length === 0}
                aria-label={`Update status for ${candidate.name}`}
              >
                <option value="">
                  {nextStatuses.length ? 'Move to...' : 'Final status'}
                </option>
                {nextStatuses.map((status) => (
                  <option key={status} value={status}>
                    {formatStatus(status)}
                  </option>
                ))}
              </select>
              <button className="btn-delete" onClick={() => onDelete(candidate.id)}>
                Delete
              </button>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default CandidateList
