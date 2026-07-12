import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { isSupabaseConfigured, supabase } from './supabase'
import './App.css'

type Todo = {
  id: number
  task: string
  is_complete: boolean
  created_at: string
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTask, setNewTask] = useState('')
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [error, setError] = useState('')

  const loadTodos = useCallback(async () => {
    if (!isSupabaseConfigured) return
    setLoading(true)
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) setError(error.message)
    else setTodos(data as Todo[])
    setLoading(false)
  }, [])

  useEffect(() => {
    void loadTodos()
  }, [loadTodos])

  async function addTodo(event: FormEvent) {
    event.preventDefault()
    const task = newTask.trim()
    if (!task || !isSupabaseConfigured) return

    const { data, error } = await supabase
      .from('todos')
      .insert({ task })
      .select()
      .single()

    if (error) setError(error.message)
    else {
      setTodos((current) => [data as Todo, ...current])
      setNewTask('')
      setError('')
    }
  }

  async function toggleTodo(todo: Todo) {
    const { error } = await supabase
      .from('todos')
      .update({ is_complete: !todo.is_complete })
      .eq('id', todo.id)

    if (error) setError(error.message)
    else setTodos((current) => current.map((item) => item.id === todo.id ? { ...item, is_complete: !item.is_complete } : item))
  }

  async function deleteTodo(id: number) {
    const { error } = await supabase.from('todos').delete().eq('id', id)
    if (error) setError(error.message)
    else setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  return (
    <main className="app-shell">
      <section className="todo-card" aria-labelledby="page-title">
        <p className="eyebrow">Supabase + React</p>
        <h1 id="page-title">My tiny todo list</h1>
        <p className="subtitle">Add, complete, and delete tasks. Each action is saved in your Supabase database.</p>

        {!isSupabaseConfigured && (
          <div className="notice">
            <strong>One small setup step:</strong> copy <code>.env.example</code> to <code>.env.local</code>, add your Project URL and publishable key, then restart <code>npm run dev</code>.
          </div>
        )}

        <form className="add-form" onSubmit={addTodo}>
          <label className="sr-only" htmlFor="new-task">New task</label>
          <input id="new-task" value={newTask} onChange={(event) => setNewTask(event.target.value)} placeholder="What needs doing?" disabled={!isSupabaseConfigured} />
          <button type="submit" disabled={!isSupabaseConfigured || !newTask.trim()}>Add task</button>
        </form>

        {error && <p className="error" role="alert">{error}</p>}
        {loading ? <p className="empty">Loading your todos…</p> : (
          <ul className="todo-list">
            {todos.map((todo) => (
              <li key={todo.id} className={todo.is_complete ? 'done' : ''}>
                <label>
                  <input type="checkbox" checked={todo.is_complete} onChange={() => void toggleTodo(todo)} />
                  <span>{todo.task}</span>
                </label>
                <button className="delete" type="button" onClick={() => void deleteTodo(todo.id)} aria-label={`Delete ${todo.task}`}>Delete</button>
              </li>
            ))}
            {isSupabaseConfigured && todos.length === 0 && <li className="empty">No tasks yet — add your first one above.</li>}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
