import { PartyPopper } from 'lucide-react'
import Card from '@/components/ui/Card'
import QuestionReviewCard from '@/components/ui/QuestionReviewCard'

export default function ErrorReviewList({ errors }) {
  return (
    <>
      <h3 className="text-2xl font-bold mb-4 text-text-primary">
        Retroalimentación: Preguntas Incorrectas
      </h3>

      {errors.length === 0 ? (
        <Card className="p-6 flex items-center gap-3 text-success">
          <PartyPopper size={20} />
          ¡Excelente trabajo! Has respondido todas las preguntas correctamente.
        </Card>
      ) : (
        <div className="space-y-6">
          {errors.map((error, idx) => (
            <QuestionReviewCard key={idx} question={error.question} userAnswer={error.userAnswer} />
          ))}
        </div>
      )}
    </>
  )
}
