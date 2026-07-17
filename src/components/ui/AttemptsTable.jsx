import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getScoreTone } from '@/lib/scoreColor'

const TONE_TEXT = {
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${minutes}:${secs.toString().padStart(2, '0')}`
}

export default function AttemptsTable({ attempts, showDetailLink = false }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-text-secondary uppercase text-xs">
            <th className="text-left p-4">Fecha</th>
            <th className="text-center p-4">Aciertos</th>
            <th className="text-center p-4">Puntaje</th>
            <th className="text-center p-4">Tiempo</th>
            {showDetailLink && <th className="text-right p-4">Detalle</th>}
          </tr>
        </thead>
        <tbody>
          {attempts.map((a) => (
            <tr key={a.id} className="border-b border-border/60">
              <td className="p-4 text-text-primary">{formatDate(a.completedAt)}</td>
              <td className="p-4 text-center font-medium">
                {a.score}/{a.total}
              </td>
              <td className="p-4 text-center">
                <span className={`font-bold ${TONE_TEXT[getScoreTone(a.score1000)]}`}>
                  {a.score1000}/1000
                </span>
              </td>
              <td className="p-4 text-center text-text-secondary">{formatTime(a.timeSpent)}</td>
              {showDetailLink && (
                <td className="p-4 text-right">
                  <Link
                    href={`/dashboard/${a.id}`}
                    className="inline-flex items-center gap-0.5 text-accent hover:text-accent-hover text-xs font-medium"
                  >
                    Ver
                    <ChevronRight size={14} />
                  </Link>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
