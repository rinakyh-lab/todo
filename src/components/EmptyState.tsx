export function EmptyState() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm py-14 text-center">
      <div className="flex justify-center mb-4">
        <svg
          className="w-16 h-16 text-gray-200"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          />
        </svg>
      </div>
      <h3 className="text-base font-semibold text-gray-600 mb-1">할 일이 없어요</h3>
      <p className="text-sm text-gray-400">새로운 할 일을 위에 입력해보세요</p>
    </div>
  )
}
