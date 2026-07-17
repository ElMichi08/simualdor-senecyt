import { Loader2, CheckCircle2 } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

export default function ResultsSummary({
  correctCount,
  total,
  score,
  saving,
  savedAttemptId,
  onRetry,
  onGoToDashboard,
}) {
  return (
    <Card className="p-6 mb-6 text-center">
      <h2 className="text-3xl font-bold text-text-primary mb-2">Resultados del Simulador</h2>

      {saving && (
        <p className="flex items-center justify-center gap-2 text-text-secondary mb-2 text-sm">
          <Loader2 size={16} className="animate-spin" />
          Guardando tu intento...
        </p>
      )}
      {savedAttemptId && (
        <p className="flex items-center justify-center gap-2 text-success text-sm mb-2">
          <CheckCircle2 size={16} />
          Intento guardado correctamente
        </p>
      )}

      <p className="text-xl text-text-secondary mb-4">
        Aciertos: {correctCount} / {total}
      </p>
      <div className="text-4xl font-bold text-accent mb-6">
        Puntaje Estimado: {score} / 1000
      </div>

      <div className="flex gap-3 justify-center">
        <Button variant="secondary" onClick={onRetry}>
          Realizar Nuevo Intento
        </Button>
        <Button variant="primary" onClick={onGoToDashboard}>
          Ver Dashboard
        </Button>
      </div>
    </Card>
  )
}
