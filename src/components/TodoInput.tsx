import { useState } from 'react'
import { type Priority } from '../types/todo'

interface Props {
  onAdd: (text: string, priority: Priority, category: string, dueDate: string | null) => void
}

const PRIORITY_OPTIONS: { value: Priority; label: string; activeClass: string }[] = [
  { value: 'low', label: '낮음', activeClass: 'bg-emerald-100 text-emerald-700 border-emerald-300' },
  { value: 'medium', label: '보통', activeClass: 'bg-amber-100 text-amber-700 border-amber-300' },
  { value: 'high', label: '높음', activeClass: 'bg-rose-100 text-rose-700 border-rose-300' },
]

export function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [category, setCategory] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [showOptions, setShowOptions] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed, priority, category.trim(), dueDate || null)
    setText('')
    setCategory('')
    setDueDate('')
    setPriority('medium')
    setShowOptions(false)
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-3 px-4 py-3.5">
          <div className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-gray-300" />
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setShowOptions(true)}
            placeholder="새로운 할 일을 입력하세요..."
            className="flex-1 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
          />
          {text.trim() && (
            <button
              type="submit"
              className="flex-shrink-0 bg-violet-600 hover:bg-violet-700 active:bg-violet-800 text-white text-sm font-medium px-4 py-1.5 rounded-xl transition-colors"
            >
              추가
            </button>
          )}
        </div>

        {showOptions && (
          <div className="border-t border-gray-100 px-4 py-3 bg-gray-50 space-y-3 animate-fade-in">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 w-14 flex-shrink-0">우선순위</span>
              <div className="flex gap-1.5">
                {PRIORITY_OPTIONS.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPriority(p.value)}
                    className={`text-xs px-3 py-1 rounded-full border transition-all font-medium ${
                      priority === p.value
                        ? p.activeClass
                        : 'border-gray-200 text-gray-500 bg-white hover:border-gray-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 w-14 flex-shrink-0">카테고리</span>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="예: 업무, 개인, 공부"
                className="flex-1 text-xs text-gray-700 placeholder-gray-400 bg-white border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300"
              />
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 w-14 flex-shrink-0">마감일</span>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                min={today}
                className="text-xs text-gray-700 bg-white border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-300"
              />
            </div>

            {!text.trim() && (
              <button
                type="button"
                onClick={() => setShowOptions(false)}
                className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
              >
                옵션 닫기
              </button>
            )}
          </div>
        )}
      </form>
    </div>
  )
}
