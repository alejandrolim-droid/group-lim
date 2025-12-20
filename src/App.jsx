import React from 'react'
import GuestList from './components/GuestList'

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Guest List</h1>
        <p>Simple one-table system: guests (CRUD in frontend)</p>
      </header>
      <main>
        <GuestList />
      </main>
    </div>
  )
}
