import { useState, useEffect } from 'react'
import { loadFriends, saveFriends, createFriend, markContacted, updateFriend, isOverdue } from './store'
import { requestPermission, scheduleAll, scheduleReminder, cancelReminder } from './notifications'
import FriendList from './components/FriendList'
import FriendDetail from './components/FriendDetail'
import AddEditFriend from './components/AddEditFriend'

export default function App() {
  const [friends, setFriends] = useState([])
  const [view, setView] = useState('list') // 'list' | 'detail' | 'add' | 'edit'
  const [selectedFriend, setSelectedFriend] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const loaded = loadFriends()
    setFriends(loaded)
    requestPermission().then(() => scheduleAll(loaded))
  }, [])

  useEffect(() => {
    saveFriends(friends)
  }, [friends])

  function handleAdd(data) {
    const friend = createFriend(data)
    setFriends(prev => [...prev, friend])
    scheduleReminder(friend)
    setView('list')
  }

  function handleEdit(data) {
    setFriends(prev => prev.map(f => {
      if (f.id !== selectedFriend.id) return f
      const updated = updateFriend(f, data)
      scheduleReminder(updated)
      return updated
    }))
    const updated = updateFriend(selectedFriend, data)
    setSelectedFriend(updated)
    setView('detail')
  }

  function handleMarkContacted(friend) {
    setFriends(prev => prev.map(f => {
      if (f.id !== friend.id) return f
      const updated = markContacted(f)
      scheduleReminder(updated)
      return updated
    }))
    const updated = markContacted(friend)
    setSelectedFriend(updated)
  }

  function handleDelete(friend) {
    cancelReminder(friend.id)
    setFriends(prev => prev.filter(f => f.id !== friend.id))
    setView('list')
    setSelectedFriend(null)
  }

  function openDetail(friend) {
    // Get the latest version from state
    const latest = friends.find(f => f.id === friend.id) || friend
    setSelectedFriend(latest)
    setView('detail')
  }

  function openEdit() {
    setView('edit')
  }

  if (view === 'add') {
    return <AddEditFriend onSave={handleAdd} onCancel={() => setView('list')} />
  }

  if (view === 'edit' && selectedFriend) {
    return (
      <AddEditFriend
        friend={selectedFriend}
        onSave={handleEdit}
        onCancel={() => setView('detail')}
      />
    )
  }

  if (view === 'detail' && selectedFriend) {
    // Always use fresh data from friends array
    const fresh = friends.find(f => f.id === selectedFriend.id) || selectedFriend
    return (
      <FriendDetail
        friend={fresh}
        onBack={() => setView('list')}
        onEdit={openEdit}
        onMarkContacted={() => handleMarkContacted(fresh)}
        onDelete={() => handleDelete(fresh)}
      />
    )
  }

  const filtered = search
    ? friends.filter(f => f.name.toLowerCase().includes(search.toLowerCase()))
    : friends

  const overdue = filtered.filter(isOverdue).sort((a, b) => new Date(a.nextReminder) - new Date(b.nextReminder))
  const upcoming = filtered.filter(f => !isOverdue(f)).sort((a, b) => new Date(a.nextReminder) - new Date(b.nextReminder))

  return (
    <FriendList
      overdue={overdue}
      upcoming={upcoming}
      isEmpty={friends.length === 0}
      search={search}
      onSearchChange={setSearch}
      onAdd={() => setView('add')}
      onSelect={openDetail}
    />
  )
}
