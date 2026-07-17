'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const questionBank = [
  {
    id: 1,
    category: 'Razonamiento Verbal',
    question:
      'Seleccione el sinónimo de la palabra en mayúsculas: El presidente dio un discurso muy ELOCUENTE.',
    options: ['Confuso', 'Persuasivo', 'Aburrido', 'Breve'],
    correctAnswer: 'Persuasivo',
    explanation:
      'Elocuente significa que tiene la capacidad de hablar o escribir de modo eficaz para deleitar, conmover o persuadir.',
  },
  {
    id: 2,
    category: 'Razonamiento Verbal',
    question:
      'Seleccione el par que tenga una relación análoga a: CIRUJANO es a BISTURÍ como...',
    options: [
      'Carpintero es a Serrucho',
      'Médico es a Hospital',
      'Policía es a Uniforme',
      'Profesor es a Escuela',
    ],
    correctAnswer: 'Carpintero es a Serrucho',
    explanation:
      'La relación es "Profesional : Herramienta principal de trabajo". El carpintero usa el serrucho como el cirujano usa el bisturí.',
  },
  {
    id: 3,
    category: 'Razonamiento Lógico',
    question:
      'Complete la siguiente sucesión numérica: 3, 6, 11, 18, 27, ___',
    options: ['34', '36', '38', '40'],
    correctAnswer: '38',
    explanation:
      'La diferencia entre los números va aumentando en números impares: +3 (6), +5 (11), +7 (18), +9 (27). La siguiente diferencia es +11. 27 + 11 = 38.',
  },
  {
    id: 4,
    category: 'Razonamiento Lógico',
    question:
      'Si 4 obreros construyen un muro en 6 días, ¿cuántos días tardarán 3 obreros en construir el mismo muro?',
    options: ['4.5 días', '8 días', '7 días', '9 días'],
    correctAnswer: '8 días',
    explanation:
      'Es una regla de tres inversa. A menos obreros, más días. (4 obreros * 6 días) / 3 obreros = 24 / 3 = 8 días.',
  },
  {
    id: 5,
    category: 'Razonamiento Abstracto',
    question:
      'Imagina un reloj analógico. Si la aguja de los minutos gira 90 grados en sentido horario desde las 12, y la de las horas avanza proporcionalmente, ¿qué hora aproximada es?',
    options: ['12:15', '3:00', '12:30', '1:15'],
    correctAnswer: '12:15',
    explanation:
      'Un giro de 90 grados de la aguja de los minutos representa un cuarto de hora (15 minutos). Por tanto, la hora es 12:15.',
  },
  {
    id: 6,
    category: 'Razonamiento Abstracto',
    question:
      'Si rotamos mentalmente la letra "p" minúscula 180 grados sobre su propio eje central, ¿qué letra obtenemos?',
    options: ['b', 'q', 'd', 'p'],
    correctAnswer: 'd',
    explanation:
      'Al rotar la "p" 180 grados, el círculo que estaba arriba a la derecha pasa a estar abajo a la izquierda, formando la letra "d".',
  },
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

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, '0')
    const s = (seconds % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  if (gameState === 'start') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg w-full text-center">
          <h1 className="text-3xl font-bold text-blue-800 mb-4">
            Simulador Prueba Senescyt
          </h1>
          <p className="text-gray-600 mb-6">
            Este simulador consta de 40 preguntas aleatorias de Razonamiento
            Lógico, Verbal y Abstracto. Tienes exactamente 60 minutos para
            completarlo.
          </p>
          <div className="bg-blue-50 text-blue-800 p-4 rounded-md mb-6 text-left">
            <ul className="list-disc pl-5 font-medium">
              <li>Preguntas: 40 (Seleccionadas aleatoriamente)</li>
              <li>Tiempo: 60 minutos</li>
              <li>Solo una respuesta correcta por pregunta</li>
            </ul>
          </div>
          <button
            onClick={startQuiz}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition"
          >
            Comenzar Intento
          </button>
        </div>
      </div>
    )
  }

  if (gameState === 'results') {
    let correctCount = 0
    const errors = []

    currentQuestions.forEach((q, index) => {
      const userAnswer = userAnswers[index]
      if (userAnswer === q.correctAnswer) {
        correctCount++
      } else {
        errors.push({
          question: q,
          userAnswer: userAnswer || 'Sin responder',
        })
      }
    })

    const score = Math.round(
      (correctCount / currentQuestions.length) * 1000
    )

    if (!savedAttemptId && !saving) {
      saveAttempt()
    }

    return (
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-md mb-6 text-center">
            <h2 className="text-3xl font-bold mb-2">
              Resultados del Simulador
            </h2>
            {saving && (
              <p className="text-blue-600 mb-2">
                Guardando tu intento...
              </p>
            )}
            {savedAttemptId && (
              <p className="text-green-600 text-sm mb-2">
                ✓ Intento guardado correctamente
              </p>
            )}
            <p className="text-xl mb-4">
              Aciertos: {correctCount} / {currentQuestions.length}
            </p>
            <div className="text-4xl font-bold text-blue-600 mb-6">
              Puntaje Estimado: {score} / 1000
            </div>
            <div className="flex gap-3 justify-center">
              <button
                onClick={startQuiz}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded transition"
              >
                Realizar Nuevo Intento
              </button>
              <button
                onClick={() => router.push('/dashboard')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition"
              >
                Ver Dashboard
              </button>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-4 text-gray-800">
            Retroalimentación: Preguntas Incorrectas
          </h3>

          {errors.length === 0 ? (
            <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded">
              ¡Excelente trabajo! Has respondido todas las preguntas
              correctamente.
            </div>
          ) : (
            <div className="space-y-6">
              {errors.map((error, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-xl shadow-sm border border-red-200"
                >
                  <span className="text-xs font-bold uppercase text-red-500 tracking-wider">
                    {error.question.category}
                  </span>
                  <p className="text-lg font-medium text-gray-800 mt-2 mb-4">
                    {error.question.question}
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-red-50 p-3 rounded border border-red-100">
                      <span className="block text-sm text-red-600 font-bold mb-1">
                        Tu respuesta:
                      </span>
                      <span className="text-gray-700">
                        {error.userAnswer}
                      </span>
                    </div>
                    <div className="bg-green-50 p-3 rounded border border-green-100">
                      <span className="block text-sm text-green-600 font-bold mb-1">
                        Respuesta Correcta:
                      </span>
                      <span className="text-gray-700">
                        {error.question.correctAnswer}
                      </span>
                    </div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-md">
                    <span className="font-bold text-blue-800 block mb-1">
                      ¿Por qué es esta la respuesta?
                    </span>
                    <p className="text-gray-700 text-sm">
                      {error.question.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  const currentQ = currentQuestions[currentIndex]

  return (
    <div className="p-4 flex flex-col items-center">
      <div className="max-w-3xl w-full">
        <div className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center mb-6 mt-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-bold text-gray-500 uppercase">
              Pregunta
            </span>
            <span className="bg-blue-100 text-blue-800 font-bold py-1 px-3 rounded-full">
              {currentIndex + 1} / {currentQuestions.length}
            </span>
          </div>
          <div
            className={`font-mono text-xl font-bold flex items-center px-4 py-1 rounded-md ${
              timeLeft < 300
                ? 'bg-red-100 text-red-600'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            ⏱ {formatTime(timeLeft)}
          </div>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-xl shadow-md mb-6">
          <span className="text-sm font-bold uppercase text-blue-500 tracking-wider mb-4 block">
            {currentQ.category}
          </span>
          <h2 className="text-xl md:text-2xl font-medium text-gray-800 mb-8">
            {currentQ.question}
          </h2>
          <div className="space-y-3">
            {currentQ.options.map((option, idx) => (
              <label
                key={idx}
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                  userAnswers[currentIndex] === option
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name={`question-${currentIndex}`}
                  value={option}
                  checked={userAnswers[currentIndex] === option}
                  onChange={() => handleAnswer(option)}
                  className="w-5 h-5 text-blue-600"
                />
                <span className="ml-3 text-lg text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center">
          <button
            onClick={prevQuestion}
            disabled={currentIndex === 0}
            className={`py-2 px-6 rounded font-medium transition ${
              currentIndex === 0
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm border'
            }`}
          >
            ← Anterior
          </button>
          {currentIndex === currentQuestions.length - 1 ? (
            <button
              onClick={finishQuiz}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-8 rounded shadow-md transition"
            >
              Finalizar Intento
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              className="bg-gray-800 hover:bg-gray-900 text-white font-medium py-2 px-8 rounded shadow-sm transition"
            >
              Siguiente →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
