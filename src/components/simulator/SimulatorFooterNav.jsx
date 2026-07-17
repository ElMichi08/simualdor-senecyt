import { ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function SimulatorFooterNav({ isFirst, isLast, onPrev, onNext, onFinish }) {
  return (
    <div className="flex justify-between items-center mt-6">
      <Button variant="secondary" onClick={onPrev} disabled={isFirst}>
        <ChevronLeft size={18} />
        Anterior
      </Button>
      {isLast ? (
        <Button variant="primary" onClick={onFinish}>
          Finalizar Intento
        </Button>
      ) : (
        <Button variant="secondary" onClick={onNext}>
          Siguiente
          <ChevronRight size={18} />
        </Button>
      )}
    </div>
  )
}
