import { useState, useEffect } from 'react'
import type { Todo } from '@mono/shared'
import './App.css'

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [title, setTitle] = useState('')

  useEffect(() => {
    fetch('/api/todos')
      .then(res => res.json())
      .then(setTodos)
  }, [])

  const addTodo = async () => {
    if (!title.trim()) return
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    const todo: Todo = await res.json()
    setTodos([...todos, todo])
    setTitle('')
  }

  const toggleTodo = async (id: string) => {
    const res = await fetch(`/api/todos/${id}`, { method: 'PATCH' })
    const updated: Todo = await res.json()
    setTodos(todos.map(t => t.id === id ? updated : t))
  }

  const deleteTodo = async (id: string) => {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' })
    setTodos(todos.filter(t => t.id !== id))
  }

  return (
    <div>
      <h1>Todo App</h1>
      <form onSubmit={e => { e.preventDefault(); addTodo() }}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Add a todo..."
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span
              onClick={() => toggleTodo(todo.id)}
              style={{ textDecoration: todo.completed ? 'line-through' : 'none', cursor: 'pointer' }}
            >
              {todo.title}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
