import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma'
import Link from 'next/link'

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
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/dashboard" className="text-blue-600 hover:text-blue-800 text-sm">
            ← Volver al Dashboard
          </Link>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Detalle del Intento</h1>
          <p className="text-gray-500 mb-4">
            {new Date(attempt.completedAt).toLocaleDateString('es-ES', { dateStyle: 'long' })}
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 p-3 rounded-lg text-center">
              <p className="text-xl font-bold text-blue-700">{attempt.score}/{attempt.total}</p>
              <p className="text-xs text-gray-600">Aciertos</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg text-center">
              <p className="text-xl font-bold text-green-700">{attempt.score1000}/1000</p>
              <p className="text-xs text-gray-600">Puntaje</p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg text-center">
              <p className="text-xl font-bold text-purple-700">{Math.floor(attempt.timeSpent / 60)}:{(attempt.timeSpent % 60).toString().padStart(2, '0')}</p>
              <p className="text-xs text-gray-600">Tiempo</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {questions.map((q, idx) => {
            const userAns = answers[idx] || 'Sin responder'
            const isCorrect = userAns === q.correctAnswer
            return (
              <div key={q.id} className={`bg-white p-6 rounded-xl shadow-sm border-l-4 ${isCorrect ? 'border-l-green-500' : 'border-l-red-500'}`}>
                <span className="text-xs font-bold uppercase text-gray-500">{q.category} — Pregunta {idx + 1}</span>
                <p className="text-lg font-medium text-gray-800 mt-1 mb-4">{q.question}</p>
                <div className="grid md:grid-cols-2 gap-3 mb-4">
                  <div className={`p-3 rounded border text-sm ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                    <span className="font-bold block mb-1">{isCorrect ? '✓ Correcto' : '✗ Tu respuesta'}</span>
                    {userAns}
                  </div>
                  {!isCorrect && (
                    <div className="bg-green-50 p-3 rounded border border-green-200 text-sm">
                      <span className="font-bold block mb-1">✓ Respuesta correcta</span>
                      {q.correctAnswer}
                    </div>
                  )}
                </div>
                <div className="bg-gray-50 p-3 rounded text-sm text-gray-600">{q.explanation}</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
