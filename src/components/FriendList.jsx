import { daysUntil, isOverdue } from '../store'

export default function FriendList({ overdue, upcoming, isEmpty, search, onSearchChange, onAdd, onSelect }) {
  return (
    <div className="screen">
      <header className="header">
        <h1>Yo</h1>
        <button className="icon-btn" onClick={onAdd} aria-label="Add friend">
          <svg width="18" height="18" viewBox="0 0 18 18"><path d="M9 1v16M1 9h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square"/></svg>
        </button>
      </header>

      {!isEmpty && (
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search friends..."
            value={search}
            onChange={e => onSearchChange(e.target.value)}
          />
        </div>
      )}

      {isEmpty ? (
        <div className="empty-state">
          <h2>No friends yet</h2>
          <p>Add someone you want to keep in touch with.</p>
          <button className="btn primary" onClick={onAdd}>Add Friend</button>
        </div>
      ) : (
        <div className="friend-list">
          {overdue.length > 0 && (
            <section>
              <h3 className="section-label">Overdue</h3>
              {overdue.map(friend => (
                <FriendRow key={friend.id} friend={friend} onClick={() => onSelect(friend)} />
              ))}
            </section>
          )}
          {upcoming.length > 0 && (
            <section>
              <h3 className="section-label">Upcoming</h3>
              {upcoming.map(friend => (
                <FriendRow key={friend.id} friend={friend} onClick={() => onSelect(friend)} />
              ))}
            </section>
          )}
          {overdue.length === 0 && upcoming.length === 0 && (
            <div className="empty-state">
              <p>No matches found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function FriendRow({ friend, onClick }) {
  const overdue = isOverdue(friend)
  const days = daysUntil(friend.nextReminder)
  const intervalLabel = {
    3: 'Every 3 days',
    7: 'Every week',
    14: 'Every 2 weeks',
    30: 'Every month',
    90: 'Every 3 months'
  }[friend.intervalDays] || `Every ${friend.intervalDays} days`

  const initial = friend.name.charAt(0).toUpperCase()
  const colorIndex = Math.abs(hashCode(friend.name)) % 6
  const colors = ['#e5b834', '#d4893f', '#c25a3c', '#a87b4f', '#8b6d3a', '#bf9b30']

  return (
    <button className="friend-row" onClick={onClick}>
      <div className="avatar" style={{ backgroundColor: colors[colorIndex] }}>{initial}</div>
      <div className="friend-info">
        <span className="friend-name">{friend.name}</span>
        <span className="friend-interval">{intervalLabel}</span>
      </div>
      {overdue ? (
        <span className="badge overdue">Check in!</span>
      ) : (
        <span className="badge upcoming">{days}d</span>
      )}
    </button>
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
