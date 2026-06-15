import React, { useEffect, useState } from 'react'
import CandidateForm from './components/CandidateForm'
import CandidateList from './components/CandidateList'
import FilterBar from './components/FilterBar'

const API_URL = '/api/candidates'

function App() {
  const [candidates, setCandidates] = useState([])
  const [filter, setFilter] = useState({ role: '', status: '' })
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchCandidates = async () => {
    try {
      setLoading(true)
      setError('')

      const params = new URLSearchParams(
        Object.entries(filter).filter(([, value]) => value)
      ).toString()
      const url = params ? `${API_URL}?${params}` : API_URL
      const res = await fetch(url)
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Unable to load candidates.')
      setCandidates(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCandidates()
  }, [filter.role, filter.status])

  const addCandidate = async (candidate) => {
    try {
      setError('')
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(candidate)
      })
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Unable to add candidate.')
      await fetchCandidates()
      setShowForm(false)
    } catch (err) {
      setError(err.message)
    }
  }

  const updateCandidate = async (id, updates) => {
    try {
      setError('')
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      })
      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Unable to update candidate.')
      await fetchCandidates()
    } catch (err) {
      setError(err.message)
    }
  }

  const deleteCandidate = async (id) => {
    if (!confirm('Delete this candidate?')) return

    try {
      setError('')
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Unable to delete candidate.')
      }

      await fetchCandidates()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="app">
      <header>
        <div>
          <p className="eyebrow">Hiring pipeline</p>
          <h1>Candidate Tracker</h1>
        </div>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Candidate'}
        </button>
      </header>

      {showForm && <CandidateForm onSubmit={addCandidate} />}

      {error && <div className="alert">{error}</div>}

      <FilterBar filter={filter} onFilter={setFilter} />

      {loading ? (
        <div className="empty-state">Loading candidates...</div>
      ) : (
        <CandidateList
          candidates={candidates}
          onUpdate={updateCandidate}
          onDelete={deleteCandidate}
        />
      )}
    </div>
  )
}

export default App
