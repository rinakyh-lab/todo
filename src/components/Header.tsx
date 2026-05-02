interface Stats {
  total: number
  active: number
  completed: number
}

interface Props {
  stats: Stats
}

export function Header({ stats }: Props) {
  return (
    <div className="text-center text-white mb-2">
      <h1 className="text-3xl font-bold mb-1 tracking-tight">할 일 관리</h1>
      <p className="text-violet-200 text-sm mb-6">오늘의 할 일을 정리하고 하나씩 완료해보세요</p>

      <div className="grid grid-cols-3 gap-3">
        <StatCard label="전체" value={stats.total} />
        <StatCard label="진행중" value={stats.active} accent />
        <StatCard label="완료" value={stats.completed} />
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  accent = false,
}: {
  label: string
  value: number
  accent?: boolean
}) {
  return (
    <div
      className={`rounded-2xl p-4 text-left ${
        accent ? 'bg-white/20 backdrop-blur-sm' : 'bg-white/10 backdrop-blur-sm'
      }`}
    >
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-xs text-violet-200 mt-0.5">{label}</p>
    </div>
  )
}
