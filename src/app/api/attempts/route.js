import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { NextResponse } from 'next/server'

export async function POST(request) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  const { questions, answers, timeSpent, total } = await request.json()

  let correctCount = 0
  questions.forEach((q, idx) => {
    if (answers[idx] === q.correctAnswer) correctCount++
  })
  const score1000 = Math.round((correctCount / questions.length) * 1000)

  const attempt = await prisma.attempt.create({
    data: {
      userId: session.user.id,
      score: correctCount,
      total,
      score1000,
      answers: JSON.stringify(answers),
      questions: JSON.stringify(questions),
      timeSpent,
    },
  })

  return NextResponse.json({ id: attempt.id })
}

export async function GET(request) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')

  if (id) {
    const attempt = await prisma.attempt.findFirst({
      where: { id, userId: session.user.id },
    })
    if (!attempt) {
      return NextResponse.json({ error: 'No encontrado' }, { status: 404 })
    }
    return NextResponse.json(attempt)
  }

  const attempts = await prisma.attempt.findMany({
    where: { userId: session.user.id },
    orderBy: { completedAt: 'desc' },
  })

  return NextResponse.json(attempts)
}
