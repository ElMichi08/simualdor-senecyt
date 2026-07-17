import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import { FileQuestion } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import StatTile from '@/components/ui/StatTile'
import EmptyState from '@/components/ui/EmptyState'
import AttemptsTable from '@/components/ui/AttemptsTable'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/')

  const attempts = await prisma.attempt.findMany({
    where: { userId: session.user.id },
    orderBy: { completedAt: 'desc' },
  })

  const avgScore =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.score1000, 0) / attempts.length)
      : null

  return (
    <div className="min-h-screen bg-bg p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <Card className="p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
              <p className="text-text-secondary">{session.user.name}</p>
            </div>
            <div className="flex gap-3">
              <Button href="/simulador" variant="primary" size="sm">
                Nuevo Intento
              </Button>
              <Button href="/" variant="secondary" size="sm">
                Inicio
              </Button>
            </div>
          </div>

          {attempts.length > 0 ? (
            <div className="grid grid-cols-3 gap-4">
              <StatTile label="Intentos" value={attempts.length} />
              <StatTile label="Promedio /1000" value={avgScore} />
              <StatTile label="Mejor puntaje" value={Math.max(...attempts.map((a) => a.score1000), 0)} />
            </div>
          ) : (
            <EmptyState
              icon={FileQuestion}
              message="Aún no has realizado ningún intento. ¡Comienza el simulador!"
              ctaLabel="Comenzar"
              ctaHref="/simulador"
            />
          )}
        </Card>

        {attempts.length > 0 && (
          <Card className="overflow-hidden">
            <h2 className="text-lg font-bold text-text-primary p-6 pb-0">Historial de Intentos</h2>
            <AttemptsTable attempts={attempts} showDetailLink />
          </Card>
        )}
      </div>
    </div>
  )
}
