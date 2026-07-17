import { Check, X } from 'lucide-react'
import Card from './Card'
import Badge from './Badge'

export default function QuestionReviewCard({ question, userAnswer, index }) {
  const answer = userAnswer || 'Sin responder'
  const isCorrect = answer === question.correctAnswer

  return (
    <Card
      className={`p-6 border-l-4 ${isCorrect ? 'border-l-success' : 'border-l-error'}`}
    >
      <div className="flex items-center gap-2 mb-2">
        <Badge tone="neutral">{question.category}</Badge>
        {typeof index === 'number' && (
          <span className="text-xs text-text-secondary">Pregunta {index + 1}</span>
        )}
      </div>
      <p className="text-lg font-medium text-text-primary mb-4">{question.question}</p>

      {isCorrect ? (
        <div className="p-3 rounded-lg bg-success-bg text-sm mb-4">
          <span className="flex items-center gap-1 font-semibold text-success mb-1">
            <Check size={14} /> Correcto
          </span>
          <span className="text-text-primary">{answer}</span>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-3 mb-4">
          <div className="p-3 rounded-lg bg-error-bg text-sm">
            <span className="flex items-center gap-1 font-semibold text-error mb-1">
              <X size={14} /> Tu respuesta
            </span>
            <span className="text-text-primary">{answer}</span>
          </div>
          <div className="p-3 rounded-lg bg-success-bg text-sm">
            <span className="flex items-center gap-1 font-semibold text-success mb-1">
              <Check size={14} /> Respuesta correcta
            </span>
            <span className="text-text-primary">{question.correctAnswer}</span>
          </div>
        </div>
      )}

      <div className="bg-bg border border-border p-3 rounded-lg text-sm text-text-secondary">
        {question.explanation}
      </div>
    </Card>
  )
}
