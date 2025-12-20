import React, { useEffect, useState } from 'react'

const STORAGE_KEY = 'guest_list'

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export default function GuestList() {
  const [guests, setGuests] = useState([])
  const [form, setForm] = useState({ name: '', email: '' })
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setGuests(JSON.parse(raw))
    } catch (e) {
      console.error('Failed to load guests', e)
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(guests))
    } catch (e) {
      console.error('Failed to save guests', e)
    }
  }, [guests])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  function handleAdd(e) {
    e.preventDefault()
    if (!form.name.trim()) return
    const newGuest = { id: uid(), name: form.name.trim(), email: form.email.trim() }
    setGuests(g => [newGuest, ...g])
    setForm({ name: '', email: '' })
  }

  function handleDelete(id) {
    if (!confirm('Delete this guest?')) return
    setGuests(g => g.filter(x => x.id !== id))
  }

  function startEdit(g) {
    setEditingId(g.id)
    setForm({ name: g.name, email: g.email })
  }

  function handleUpdate(e) {
    e.preventDefault()
    setGuests(g => g.map(x => (x.id === editingId ? { ...x, name: form.name.trim(), email: form.email.trim() } : x)))
    setEditingId(null)
    setForm({ name: '', email: '' })
  }

  function handleCancel() {
    setEditingId(null)
    setForm({ name: '', email: '' })
  }

  return (
    <div className="guest-list">
      <section className="form">
        <h2>{editingId ? 'Edit Guest' : 'Add Guest'}</h2>
        <form onSubmit={editingId ? handleUpdate : handleAdd}>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
          <input name="email" placeholder="Email (optional)" value={form.email} onChange={handleChange} />
          <div className="buttons">
            <button type="submit">{editingId ? 'Save' : 'Add'}</button>
            {editingId && <button type="button" onClick={handleCancel}>Cancel</button>}
          </div>
        </form>
      </section>

      <section className="list">
        <h2>Guests ({guests.length})</h2>
        {guests.length === 0 && <p>No guests yet.</p>}
        <ul>
          {guests.map(g => (
            <li key={g.id}>
              <div className="info">
                <strong>{g.name}</strong>
                {g.email && <span className="email">{g.email}</span>}
              </div>
              <div className="actions">
                <button onClick={() => startEdit(g)}>Edit</button>
                <button onClick={() => handleDelete(g.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
