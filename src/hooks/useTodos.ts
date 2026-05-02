import { useState, useCallback } from 'react'
import { type Todo, type FilterType, type Priority } from '../types/todo'
import { useLocalStorage } from './useLocalStorage'

export function useTodos() {
  const [allTodos, setAllTodos] = useLocalStorage<Todo[]>('todos-v1', [])
  const [filter, setFilter] = useLocalStorage<FilterType>('todos-filter', 'all')
  const [search, setSearch] = useState('')

  const addTodo = useCallback(
    (text: string, priority: Priority, category: string, dueDate: string | null) => {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        text,
        completed: false,
        priority,
        category,
        dueDate,
        createdAt: new Date().toISOString(),
      }
      setAllTodos((prev) => [newTodo, ...prev])
    },
    [setAllTodos],
  )

  const toggleTodo = useCallback(
    (id: string) => {
      setAllTodos((prev) =>
        prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
      )
    },
    [setAllTodos],
  )

  const deleteTodo = useCallback(
    (id: string) => {
      setAllTodos((prev) => prev.filter((todo) => todo.id !== id))
    },
    [setAllTodos],
  )

  const editTodo = useCallback(
    (id: string, text: string) => {
      setAllTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, text } : todo)))
    },
    [setAllTodos],
  )

  const clearCompleted = useCallback(() => {
    setAllTodos((prev) => prev.filter((todo) => !todo.completed))
  }, [setAllTodos])

  const filteredTodos = allTodos.filter((todo) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && !todo.completed) ||
      (filter === 'completed' && todo.completed)

    const q = search.toLowerCase()
    const matchesSearch =
      q === '' ||
      todo.text.toLowerCase().includes(q) ||
      todo.category.toLowerCase().includes(q)

    return matchesFilter && matchesSearch
  })

  const stats = {
    total: allTodos.length,
    active: allTodos.filter((t) => !t.completed).length,
    completed: allTodos.filter((t) => t.completed).length,
  }

  return {
    todos: filteredTodos,
    filter,
    setFilter,
    search,
    setSearch,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    stats,
  }
}
