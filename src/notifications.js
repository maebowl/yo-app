export async function requestPermission() {
  if (!('Notification' in window)) return false
  if (Notification.permission === 'granted') return true
  const result = await Notification.requestPermission()
  return result === 'granted'
}

const scheduledTimers = new Map()

export function scheduleReminder(friend) {
  cancelReminder(friend.id)

  const delay = new Date(friend.nextReminder) - new Date()
  if (delay <= 0) return

  // For delays longer than ~24 days, setTimeout overflows.
  // Cap at 24 days and re-schedule when the timer fires if still in the future.
  const maxDelay = 24 * 24 * 60 * 60 * 1000
  const actualDelay = Math.min(delay, maxDelay)

  const timer = setTimeout(() => {
    scheduledTimers.delete(friend.id)

    const remaining = new Date(friend.nextReminder) - new Date()
    if (remaining > 1000) {
      scheduleReminder(friend)
      return
    }

    if (Notification.permission === 'granted') {
      new Notification('Yo!', {
        body: `Hit up ${friend.name} — it's been a minute.`,
        icon: '/icon-192.png',
        tag: `friend-${friend.id}`
      })
    }
  }, actualDelay)

  scheduledTimers.set(friend.id, timer)
}

export function cancelReminder(friendId) {
  if (scheduledTimers.has(friendId)) {
    clearTimeout(scheduledTimers.get(friendId))
    scheduledTimers.delete(friendId)
  }
}

export function scheduleAll(friends) {
  friends.forEach(scheduleReminder)
}
