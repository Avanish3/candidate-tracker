import React, { useState } from 'react'

const ROLES = ['Vibe Coder', 'Laravel Lead', 'VA', 'Designer', 'Other']
const STATUSES = ['new', 'vetting', 'interview', 'offer', 'hired', 'rejected']
const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  role: ROLES[0],
  status: 'new'
}

function CandidateForm({ onSubmit }) {
  const [form, setForm] = useState(INITIAL_FORM)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
    setForm(INITIAL_FORM)
  }

  return (
    <section className="form-card">
      <h2>Add Candidate</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              id="name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="role">Role *</label>
            <select id="role" name="role" value={form.role} onChange={handleChange}>
              {ROLES.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={form.status} onChange={handleChange}>
              {STATUSES.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">Add Candidate</button>
          <button type="button" className="btn-secondary" onClick={() => setForm(INITIAL_FORM)}>
            Clear
          </button>
        </div>
      </form>
    </section>
  )
}

export default CandidateForm
