import Card from '@/components/ui/Card'
import ProgressBar from '@/components/ui/ProgressBar'

export default function CategoryBreakdown({ stats, order }) {
  return (
    <Card className="p-6 mb-6">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-text-secondary mb-4">
        Desglose por categoría
      </h3>
      <div className="space-y-4">
        {order.map((category) => {
          const stat = stats[category]
          const total = stat?.total || 0
          const correct = stat?.correct || 0
          const pct = total > 0 ? Math.round((correct / total) * 100) : null

          return (
            <div key={category}>
              <div className="flex justify-between items-baseline mb-1.5">
                <span className="text-sm font-medium text-text-primary">{category}</span>
                <span className="text-sm text-text-secondary">
                  {total > 0 ? `${correct}/${total} · ${pct}%` : '—'}
                </span>
              </div>
              <ProgressBar value={correct} max={total || 1} />
            </div>
          )
        })}
      </div>
    </Card>
  )
}
