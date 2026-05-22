const STORAGE_KEY = 'friendtracker_friends'

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export function loadFriends() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function saveFriends(friends) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(friends))
}

export function createFriend({ name, notes = '', intervalDays = 7, lastContacted = new Date().toISOString() }) {
  const nextReminder = new Date(lastContacted)
  nextReminder.setDate(nextReminder.getDate() + intervalDays)

  return {
    id: generateId(),
    name: name.trim(),
    notes,
    intervalDays,
    lastContacted,
    nextReminder: nextReminder.toISOString(),
    createdAt: new Date().toISOString()
  }
}

export function markContacted(friend) {
  const now = new Date()
  const nextReminder = new Date()
  nextReminder.setDate(now.getDate() + friend.intervalDays)

  return {
    ...friend,
    lastContacted: now.toISOString(),
    nextReminder: nextReminder.toISOString()
  }
}

export function updateFriend(friend, updates) {
  const updated = { ...friend, ...updates }
  if (updates.intervalDays || updates.lastContacted) {
    const base = new Date(updated.lastContacted)
    base.setDate(base.getDate() + updated.intervalDays)
    updated.nextReminder = base.toISOString()
  }
  return updated
}

export const INTERVALS = [
  { days: 3, label: 'Every 3 days' },
  { days: 7, label: 'Every week' },
  { days: 14, label: 'Every 2 weeks' },
  { days: 30, label: 'Every month' },
  { days: 90, label: 'Every 3 months' }
]

export function daysUntil(dateString) {
  const now = new Date()
  const target = new Date(dateString)
  const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24))
  return diff
}

export function isOverdue(friend) {
  return new Date(friend.nextReminder) <= new Date()
}

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}
