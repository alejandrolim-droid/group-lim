import React from 'react'
import TodoList from './components/TodoList'

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Simple To-Do Module</h1>
        <p>Single-table system example (no DB) — local state only</p>
      </header>
      <main>
        <TodoList />
      </main>
    </div>
  )
}
