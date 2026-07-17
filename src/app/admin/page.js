import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { ArrowLeft, LayoutDashboard, Users } from 'lucide-react'
import Card from '@/components/ui/Card'
import StatTile from '@/components/ui/StatTile'
import Avatar from '@/components/ui/Avatar'
import EmptyState from '@/components/ui/EmptyState'
import AttemptsTable from '@/components/ui/AttemptsTable'

export default async function AdminPage() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/')

  const users = await prisma.user.findMany({
    include: {
      attempts: {
        orderBy: { completedAt: 'desc' },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  const totalAttempts = users.reduce((sum, u) => sum + u.attempts.length, 0)
  const bestScore =
    users.length > 0
      ? Math.max(
          ...users.map((u) =>
            u.attempts.length > 0 ? Math.max(...u.attempts.map((a) => a.score1000)) : 0
          )
        )
      : 0

  const allScores = users.flatMap((u) => u.attempts.map((a) => a.score1000))
  const avgScore =
    allScores.length > 0
      ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length)
      : 0

  return (
    <div className="min-h-screen bg-bg p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-accent hover:text-accent-hover text-sm"
          >
            <ArrowLeft size={14} />
            Inicio
          </Link>
        </div>

        <h1 className="flex items-center gap-2 text-2xl font-bold text-text-primary mb-6">
          <LayoutDashboard className="text-accent" size={24} />
          Panel General — Todos los Usuarios
        </h1>

        <div className="grid grid-cols-4 gap-4 mb-8">
          <StatTile label="Usuarios registrados" value={users.length} />
          <StatTile label="Intentos totales" value={totalAttempts} />
          <StatTile label="Promedio global /1000" value={avgScore} />
          <StatTile label="Mejor puntaje /1000" value={bestScore} />
        </div>

        {users.length === 0 ? (
          <EmptyState icon={Users} message="No hay usuarios registrados aún." />
        ) : (
          <div className="space-y-6">
            {users.map((user) => (
              <Card key={user.id} className="overflow-hidden">
                <div className="p-4 border-b border-border flex items-center gap-3">
                  <Avatar src={user.image} name={user.name} size={32} />
                  <div>
                    <p className="font-medium text-text-primary">{user.name}</p>
                    <p className="text-xs text-text-secondary">
                      {user.email} — {user.attempts.length} intento(s)
                    </p>
                  </div>
                </div>
                {user.attempts.length > 0 && (
                  <AttemptsTable attempts={user.attempts.slice(0, 5)} showDetailLink={false} />
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
