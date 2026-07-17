import Button from './Button'

export default function EmptyState({ icon: Icon, message, ctaLabel, ctaHref }) {
  return (
    <div className="flex flex-col items-center text-center gap-3 py-10 px-4 bg-bg border border-border rounded-lg">
      {Icon && <Icon className="text-text-secondary" size={28} strokeWidth={1.5} />}
      <p className="text-text-secondary">{message}</p>
      {ctaLabel && ctaHref && (
        <Button href={ctaHref} variant="primary" size="sm">
          {ctaLabel}
        </Button>
      )}
    </div>
  )
}
