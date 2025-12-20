import React, { useEffect, useState } from 'react'

function uid() {
  return Math.random().toString(36).slice(2, 9)
}

export default function TodoList() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem('todos')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [title, setTitle] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  function addTodo(e) {
    e.preventDefault()
    if (!title.trim()) return
    const newTodo = { id: uid(), title: title.trim(), completed: false }
    setTodos(prev => [newTodo, ...prev])
    setTitle('')
  }

  function removeTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  function toggleComplete(id) {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  function startEdit(todo) {
    setEditingId(todo.id)
    setEditingText(todo.title)
  }

  function saveEdit(e) {
    e.preventDefault()
    if (!editingText.trim()) return
    setTodos(prev => prev.map(t => t.id === editingId ? { ...t, title: editingText.trim() } : t))
    setEditingId(null)
    setEditingText('')
  }

  function clearCompleted() {
    setTodos(prev => prev.filter(t => !t.completed))
  }

  return (
    <div className="todo">
      <form onSubmit={addTodo} className="add-form">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Add new to-do" />
        <button type="submit">Add</button>
      </form>

      <ul className="list">
        {todos.length === 0 && <li className="empty">No to-dos yet</li>}
        {todos.length > 0 && (
          <li className="controls"><button onClick={clearCompleted}>Clear completed</button></li>
        )}
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'done' : ''}>
            <div className="left">
              <input type="checkbox" checked={todo.completed} onChange={() => toggleComplete(todo.id)} />
              {editingId === todo.id ? (
                <form onSubmit={saveEdit} className="edit-form">
                  <input value={editingText} onChange={e => setEditingText(e.target.value)} />
                  <button type="submit">Save</button>
                  <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
                </form>
              ) : (
                <span className="title">{todo.title}</span>
              )}
            </div>
            <div className="actions">
              <button onClick={() => startEdit(todo)}>Edit</button>
              <button onClick={() => removeTodo(todo.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
