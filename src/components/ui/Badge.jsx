const TONE_CLASSES = {
  neutral: 'bg-bg text-text-secondary border border-border',
  accent: 'bg-accent/10 text-accent border border-transparent',
  success: 'bg-success-bg text-success border border-transparent',
  warning: 'bg-warning-bg text-warning border border-transparent',
  error: 'bg-error-bg text-error border border-transparent',
}

export default function Badge({ tone = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
