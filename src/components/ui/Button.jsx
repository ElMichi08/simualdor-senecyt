import Link from 'next/link'

const VARIANT_CLASSES = {
  primary: 'bg-accent text-white hover:bg-accent-hover border border-transparent',
  secondary: 'bg-surface text-text-primary border border-border hover:bg-bg',
  ghost: 'bg-transparent text-text-secondary hover:text-text-primary border border-transparent',
}

const SIZE_CLASSES = {
  sm: 'text-sm px-3 py-1.5 gap-1.5',
  md: 'text-base px-4 py-2 gap-2',
  lg: 'text-base px-5 py-3 gap-2',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  disabled = false,
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`

  if (href && !disabled) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  )
}
