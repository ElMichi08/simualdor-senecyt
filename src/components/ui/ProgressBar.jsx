const TONE_CLASSES = {
  accent: 'bg-accent',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
}

export default function ProgressBar({ value, max, tone = 'accent', className = '' }) {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0

  return (
    <div className={`h-1 w-full rounded-full bg-border overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-full transition-[width,background-color] duration-500 ${TONE_CLASSES[tone]}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
