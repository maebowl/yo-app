import { isOverdue, formatDate, daysUntil } from '../store'

export default function FriendDetail({ friend, onBack, onEdit, onMarkContacted, onDelete }) {
  const overdue = isOverdue(friend)
  const initial = friend.name.charAt(0).toUpperCase()
  const colorIndex = Math.abs(hashCode(friend.name)) % 6
  const colors = ['#e5b834', '#d4893f', '#c25a3c', '#a87b4f', '#8b6d3a', '#bf9b30']

  return (
    <div className="screen">
      <header className="header">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <button className="text-btn" onClick={onEdit}>Edit</button>
      </header>

      <div className="detail-hero">
        <div className="avatar large" style={{ backgroundColor: colors[colorIndex] }}>{initial}</div>
        <h2>{friend.name}</h2>
        <span className="friend-interval">
          {{3:'Every 3 days',7:'Every week',14:'Every 2 weeks',30:'Every month',90:'Every 3 months'}[friend.intervalDays] || `Every ${friend.intervalDays} days`}
        </span>
      </div>

      <div className="detail-section">
        <h3 className="section-label">Status</h3>
        <div className="detail-card">
          <div className="detail-row">
            <span>Next check-in</span>
            {overdue ? (
              <span className="text-red">Overdue!</span>
            ) : (
              <span>{formatDate(friend.nextReminder)} ({daysUntil(friend.nextReminder)}d)</span>
            )}
          </div>
          <div className="detail-row">
            <span>Last contacted</span>
            <span>{formatDate(friend.lastContacted)}</span>
          </div>
          <div className="detail-row">
            <span>Added</span>
            <span>{formatDate(friend.createdAt)}</span>
          </div>
        </div>
      </div>

      {friend.notes && (
        <div className="detail-section">
          <h3 className="section-label">Notes</h3>
          <div className="detail-card">
            <p className="notes-text">{friend.notes}</p>
          </div>
        </div>
      )}

      <div className="detail-actions">
        <button className="btn primary" onClick={onMarkContacted}>
          ✓ Mark as Contacted
        </button>
        <button className="btn danger" onClick={onDelete}>
          Delete Friend
        </button>
      </div>
    </div>
  )
}

function hashCode(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i)
    hash |= 0
  }
  return hash
}
