import React from 'react'

const ROLES = ['Vibe Coder', 'Laravel Lead', 'VA', 'Designer', 'Other']
const STATUSES = ['new', 'vetting', 'interview', 'offer', 'hired', 'rejected']

function formatStatus(status) {
  return status.charAt(0).toUpperCase() + status.slice(1)
}

function FilterBar({ filter, onFilter }) {
  return (
    <section className="filter-bar" aria-label="Candidate filters">
      <div className="filter-group">
        <label htmlFor="role-filter">Role</label>
        <select
          id="role-filter"
          value={filter.role}
          onChange={(e) => onFilter({ ...filter, role: e.target.value })}
        >
          <option value="">All roles</option>
          {ROLES.map((role) => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="status-filter">Status</label>
        <select
          id="status-filter"
          value={filter.status}
          onChange={(e) => onFilter({ ...filter, status: e.target.value })}
        >
          <option value="">All statuses</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>{formatStatus(status)}</option>
          ))}
        </select>
      </div>
    </section>
  )
}

export default FilterBar
