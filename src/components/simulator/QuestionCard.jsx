import Badge from '@/components/ui/Badge'

export default function QuestionCard({ question, selectedAnswer, onSelect, name }) {
  return (
    <div className="py-2">
      <Badge tone="accent" className="mb-4">
        {question.category}
      </Badge>
      <h2 className="text-xl md:text-2xl font-medium text-text-primary leading-relaxed mb-8">
        {question.question}
      </h2>
      <div className="space-y-3">
        {question.options.map((option) => (
          <label
            key={option}
            className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-accent ${
              selectedAnswer === option
                ? 'border-accent bg-accent/10'
                : 'border-border hover:bg-bg'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={selectedAnswer === option}
              onChange={() => onSelect(option)}
              className="w-5 h-5 accent-[var(--color-accent)]"
            />
            <span className="ml-3 text-lg text-text-primary">{option}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
