interface StatsCardProps {
  title: string
  value: string
  detail: string
  accent: string
}

export default function StatsCard({ title, value, detail, accent }: StatsCardProps) {
  return (
    <div className="rounded-[1.5rem] border border-surface-container bg-surface-container-low p-5 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
      <div className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${accent}`}>
        {title}
      </div>
      <div className="mt-4 text-3xl font-semibold text-on-surface">{value}</div>
      <p className="mt-2 text-sm text-on-surface-variant">{detail}</p>
    </div>
  )
}
