import { useTodos } from '../hooks/useTodos'
import { Header } from './Header'
import { TodoInput } from './TodoInput'
import { FilterBar } from './FilterBar'
import { TodoList } from './TodoList'

export function TodoApp() {
  const {
    todos,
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
  } = useTodos()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-violet-600 to-purple-700 pb-36 pt-10">
        <div className="max-w-2xl mx-auto px-4">
          <Header stats={stats} />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 -mt-28 pb-12">
        <div className="space-y-3">
          <TodoInput onAdd={addTodo} />
          <FilterBar
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
            completedCount={stats.completed}
            onClearCompleted={clearCompleted}
          />
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />
        </div>
      </div>
    </div>
  )
}
