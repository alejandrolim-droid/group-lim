import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import TodoList from '../TodoList'

beforeEach(() => localStorage.clear())

test('adds a todo and displays it', () => {
  render(<TodoList />)
  const input = screen.getByPlaceholderText(/Add new to-do/i)
  const addBtn = screen.getByText(/Add/i)
  fireEvent.change(input, { target: { value: 'Buy milk' } })
  fireEvent.click(addBtn)
  expect(screen.getByText('Buy milk')).toBeInTheDocument()
})

test('toggles and clears completed', () => {
  render(<TodoList />)
  const input = screen.getByPlaceholderText(/Add new to-do/i)
  const addBtn = screen.getByText(/Add/i)
  fireEvent.change(input, { target: { value: 'Task A' } })
  fireEvent.click(addBtn)
  const checkbox = screen.getByRole('checkbox')
  fireEvent.click(checkbox)
  expect(screen.getByText('Task A')).toHaveClass('title')
  const clearBtn = screen.getByText(/Clear completed/i)
  fireEvent.click(clearBtn)
  expect(screen.queryByText('Task A')).not.toBeInTheDocument()
})
