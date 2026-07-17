import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Card from '@/components/ui/Card'
import StatTile from '@/components/ui/StatTile'
import QuestionReviewCard from '@/components/ui/QuestionReviewCard'

export default async function AttemptDetailPage({ params }) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) redirect('/')

  const attempt = await prisma.attempt.findFirst({
    where: { id: params.id, userId: session.user.id },
  })

  if (!attempt) redirect('/dashboard')

  const questions = JSON.parse(attempt.questions)
  const answers = JSON.parse(attempt.answers)

  return (
    <div className="min-h-screen bg-bg p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1 text-accent hover:text-accent-hover text-sm"
          >
            <ArrowLeft size={14} />
            Volver al Dashboard
          </Link>
        </div>

        <Card className="p-6 mb-6">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Detalle del Intento</h1>
          <p className="text-text-secondary mb-4">
            {new Date(attempt.completedAt).toLocaleDateString('es-ES', { dateStyle: 'long' })}
          </p>
          <div className="grid grid-cols-3 gap-4">
            <StatTile label="Aciertos" value={`${attempt.score}/${attempt.total}`} />
            <StatTile label="Puntaje" value={`${attempt.score1000}/1000`} />
            <StatTile
              label="Tiempo"
              value={`${Math.floor(attempt.timeSpent / 60)}:${(attempt.timeSpent % 60).toString().padStart(2, '0')}`}
            />
          </div>
        </Card>

        <div className="space-y-4">
          {questions.map((q, idx) => (
            <QuestionReviewCard key={q.id} question={q} userAnswer={answers[idx]} index={idx} />
          ))}
        </div>
      </div>
    </div>
  )
}
