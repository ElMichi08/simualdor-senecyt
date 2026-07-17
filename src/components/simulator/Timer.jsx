import { Clock } from 'lucide-react'
import ProgressBar from '@/components/ui/ProgressBar'

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

function getStage(timeLeft) {
  if (timeLeft < 60) return { tone: 'error', textClass: 'text-error', showIcon: true }
  if (timeLeft < 300) return { tone: 'warning', textClass: 'text-warning', showIcon: true }
  if (timeLeft < 900) return { tone: 'accent', textClass: 'text-text-primary', showIcon: true }
  return { tone: 'accent', textClass: 'text-text-secondary', showIcon: false }
}

export default function Timer({ timeLeft, total = 3600 }) {
  const stage = getStage(timeLeft)

  return (
    <div className="flex flex-col items-end gap-1.5 min-w-[7rem]">
      <div
        className={`font-mono text-xl font-bold flex items-center gap-2 transition-colors duration-500 ${stage.textClass}`}
      >
        {stage.showIcon && <Clock size={18} />}
        {formatTime(timeLeft)}
      </div>
      <ProgressBar value={timeLeft} max={total} tone={stage.tone} className="w-28" />
    </div>
  )
}
