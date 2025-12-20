import React from 'react'
import TodoList from './components/TodoList'

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>To‑Do List</h1>
        <p>Simple single-table system: todos (CRUD in frontend)</p>
      </header>
      <main>
        <TodoList />
      </main>
    </div>
  )
}
