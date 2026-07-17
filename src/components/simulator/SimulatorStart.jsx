import { ListChecks, Clock, CircleCheck } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

const RULES = [
  { icon: ListChecks, text: 'Preguntas: 40 (seleccionadas aleatoriamente)' },
  { icon: Clock, text: 'Tiempo: 60 minutos' },
  { icon: CircleCheck, text: 'Solo una respuesta correcta por pregunta' },
]

export default function SimulatorStart({ onStart }) {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center p-4">
      <Card className="p-8 max-w-lg w-full text-center">
        <h1 className="text-3xl font-bold text-text-primary mb-4">
          Simulador Prueba Senescyt
        </h1>
        <p className="text-text-secondary mb-6">
          Este simulador consta de 40 preguntas aleatorias de Razonamiento
          Lógico, Verbal y Abstracto. Tienes exactamente 60 minutos para
          completarlo.
        </p>
        <div className="bg-bg border border-border rounded-lg p-4 mb-6 text-left">
          <ul className="space-y-2">
            {RULES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-text-primary font-medium">
                <Icon className="text-accent shrink-0" size={18} />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <Button onClick={onStart} variant="primary" size="lg" className="w-full">
          Comenzar Intento
        </Button>
      </Card>
    </div>
  )
}
