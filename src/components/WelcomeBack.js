import { GraduationCap } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

export default function WelcomeBack({ name }) {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center bg-bg p-4">
      <Card className="p-10 max-w-md w-full text-center">
        <GraduationCap className="text-accent mx-auto mb-4" size={44} strokeWidth={1.5} />
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          Hola, {name?.split(' ')[0] || 'de nuevo'}
        </h1>
        <p className="text-text-secondary mb-8">
          Ya iniciaste sesión. Cuando estés listo, comienza tu intento del
          simulador de 40 preguntas.
        </p>

        <Button href="/simulador" variant="primary" size="lg" className="w-full">
          Ir al Simulador
        </Button>

        <div className="mt-4">
          <Button href="/dashboard" variant="ghost" size="sm">
            Ver mi Dashboard
          </Button>
        </div>
      </Card>
    </div>
  )
}
