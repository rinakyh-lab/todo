import { type FilterType } from '../types/todo'

interface Props {
  filter: FilterType
  setFilter: (f: FilterType) => void
  search: string
  setSearch: (s: string) => void
  completedCount: number
  onClearCompleted: () => void
}

const FILTER_OPTIONS: { value: FilterType; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행중' },
  { value: 'completed', label: '완료' },
]

export function FilterBar({
  filter,
  setFilter,
  search,
  setSearch,
  completedCount,
  onClearCompleted,
}: Props) {
  return (
    <div className="space-y-2.5">
      <div className="flex gap-1 bg-white rounded-2xl p-1.5 shadow-lg border border-gray-100">
        {FILTER_OPTIONS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`flex-1 text-sm py-2 px-3 rounded-xl font-medium transition-all duration-150 ${
              filter === f.value
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="할 일 검색..."
            className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-gray-100 rounded-xl shadow-lg placeholder-gray-400 text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="검색어 지우기"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>

        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-sm text-gray-500 hover:text-rose-600 bg-white border border-gray-100 hover:border-rose-200 rounded-xl px-3 py-2 shadow-lg transition-colors whitespace-nowrap"
          >
            완료 삭제 ({completedCount})
          </button>
        )}
      </div>
    </div>
  )
}
