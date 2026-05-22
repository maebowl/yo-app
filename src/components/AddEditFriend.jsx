import { useState } from 'react'
import { INTERVALS } from '../store'

export default function AddEditFriend({ friend, onSave, onCancel }) {
  const isEditing = !!friend

  const [name, setName] = useState(friend?.name || '')
  const [notes, setNotes] = useState(friend?.notes || '')
  const [intervalDays, setIntervalDays] = useState(friend?.intervalDays || 7)
  const [lastContacted, setLastContacted] = useState(
    (friend?.lastContacted || new Date().toISOString()).split('T')[0]
  )

  const isValid = name.trim().length > 0

  function handleSubmit(e) {
    e.preventDefault()
    if (!isValid) return
    onSave({
      name: name.trim(),
      notes,
      intervalDays,
      lastContacted: new Date(lastContacted + 'T12:00:00').toISOString()
    })
  }

  return (
    <div className="screen">
      <header className="header">
        <button className="text-btn" onClick={onCancel}>Cancel</button>
        <h2>{isEditing ? 'Edit Friend' : 'Add Friend'}</h2>
        <button className="text-btn bold" onClick={handleSubmit} disabled={!isValid}>
          {isEditing ? 'Save' : 'Add'}
        </button>
      </header>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-section">
          <label className="section-label">Who</label>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={e => setName(e.target.value)}
            autoFocus
            className="form-input"
          />
          <textarea
            placeholder="Notes (optional)"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={3}
            className="form-input"
          />
        </div>

        <div className="form-section">
          <label className="section-label">Remind me</label>
          <div className="interval-picker">
            {INTERVALS.map(interval => (
              <button
                key={interval.days}
                type="button"
                className={`interval-option ${intervalDays === interval.days ? 'active' : ''}`}
                onClick={() => setIntervalDays(interval.days)}
              >
                {interval.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <label className="section-label">Last contacted</label>
          <input
            type="date"
            value={lastContacted}
            max={new Date().toISOString().split('T')[0]}
            onChange={e => setLastContacted(e.target.value)}
            className="form-input"
          />
        </div>
      </form>
    </div>
  )
}
