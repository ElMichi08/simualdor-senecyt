'use client'

import { useState } from 'react'

function getInitials(name) {
  if (!name) return '?'
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

export default function Avatar({ src, name, size = 32 }) {
  const [failed, setFailed] = useState(false)
  const dimension = { width: size, height: size }

  if (!src || failed) {
    return (
      <div
        className="rounded-full bg-accent/10 text-accent flex items-center justify-center font-semibold shrink-0"
        style={{ ...dimension, fontSize: size * 0.4 }}
      >
        {getInitials(name)}
      </div>
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={name || 'Avatar'}
      className="rounded-full shrink-0 object-cover"
      style={dimension}
      onError={() => setFailed(true)}
    />
  )
}
