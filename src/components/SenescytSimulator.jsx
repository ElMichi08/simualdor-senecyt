'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import questionBank from '@/data/questions'
import ProgressBar from '@/components/ui/ProgressBar'
import Timer from '@/components/simulator/Timer'
import SimulatorStart from '@/components/simulator/SimulatorStart'
import QuestionCard from '@/components/simulator/QuestionCard'
import SimulatorFooterNav from '@/components/simulator/SimulatorFooterNav'
import CategoryBreakdown from '@/components/simulator/CategoryBreakdown'
import ResultsSummary from '@/components/simulator/ResultsSummary'
import ErrorReviewList from '@/components/simulator/ErrorReviewList'

const CATEGORY_ORDER = [
  'Razonamiento Verbal',
  'Razonamiento Lógico',
  'Razonamiento Abstracto',
]

export default function SenescytSimulator({ userId }) {
  const router = useRouter()
  const [gameState, setGameState] = useState('start')
  const [currentQuestions, setCurrentQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userAnswers, setUserAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(3600)
  const [saving, setSaving] = useState(false)
  const [savedAttemptId, setSavedAttemptId] = useState(null)

  const startQuiz = () => {
    const shuffled = [...questionBank].sort(() => 0.5 - Math.random())
    const selected = shuffled.slice(0, Math.min(40, questionBank.length))
    setCurrentQuestions(selected)
    setCurrentIndex(0)
    setUserAnswers({})
    setTimeLeft(3600)
    setGameState('playing')
  }

  useEffect(() => {
    let timer
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && gameState === 'playing') {
      finishQuiz()
    }
    return () => clearInterval(timer)
  }, [gameState, timeLeft])

  const handleAnswer = (answer) => {
    setUserAnswers({ ...userAnswers, [currentIndex]: answer })
  }

  const nextQuestion = () => {
    if (currentIndex < currentQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const finishQuiz = () => {
    setGameState('results')
  }

  const saveAttempt = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/attempts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questions: currentQuestions,
          answers: userAnswers,
          timeSpent: 3600 - timeLeft,
          total: currentQuestions.length,
        }),
      })
      const data = await res.json()
      if (res.ok) {
        setSavedAttemptId(data.id)
      }
    } catch (e) {
      console.error('Error saving attempt', e)
    } finally {
      setSaving(false)
    }
  }

  if (gameState === 'start') {
    return <SimulatorStart onStart={startQuiz} />
  }

  if (gameState === 'results') {
    let correctCount = 0
    const errors = []
    const categoryStats = {}

    currentQuestions.forEach((q, index) => {
      const userAnswer = userAnswers[index]
      const isCorrect = userAnswer === q.correctAnswer

      if (!categoryStats[q.category]) {
        categoryStats[q.category] = { correct: 0, total: 0 }
      }
      categoryStats[q.category].total++
      if (isCorrect) categoryStats[q.category].correct++

      if (isCorrect) {
        correctCount++
      } else {
        errors.push({
          question: q,
          userAnswer: userAnswer || 'Sin responder',
        })
      }
    })

    const score = Math.round((correctCount / currentQuestions.length) * 1000)

    if (!savedAttemptId && !saving) {
      saveAttempt()
    }

    return (
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <ResultsSummary
            correctCount={correctCount}
            total={currentQuestions.length}
            score={score}
            saving={saving}
            savedAttemptId={savedAttemptId}
            onRetry={startQuiz}
            onGoToDashboard={() => router.push('/dashboard')}
          />

          <CategoryBreakdown stats={categoryStats} order={CATEGORY_ORDER} />

          <ErrorReviewList errors={errors} />
        </div>
      </div>
    )
  }

  const currentQ = currentQuestions[currentIndex]

  return (
    <div className="p-4 flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <div className="flex justify-between items-start mb-6 mt-4">
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-text-secondary">
              Pregunta {currentIndex + 1} / {currentQuestions.length}
            </span>
            <ProgressBar value={currentIndex + 1} max={currentQuestions.length} className="w-40" />
          </div>
          <Timer timeLeft={timeLeft} />
        </div>

        <QuestionCard
          question={currentQ}
          name={`question-${currentIndex}`}
          selectedAnswer={userAnswers[currentIndex]}
          onSelect={handleAnswer}
        />

        <SimulatorFooterNav
          isFirst={currentIndex === 0}
          isLast={currentIndex === currentQuestions.length - 1}
          onPrev={prevQuestion}
          onNext={nextQuestion}
          onFinish={finishQuiz}
        />
      </div>
    </div>
  )
}
