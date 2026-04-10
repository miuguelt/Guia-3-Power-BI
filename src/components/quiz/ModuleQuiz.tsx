import { useState } from 'react'
import { QuizQuestion } from '../../data/quizData'
import { Card } from '../ui/Card'
import { CheckCircle, XCircle } from 'lucide-react'

interface ModuleQuizProps {
  questions: QuizQuestion[]
  moduleId: number
  onComplete?: (score: number) => void
}

export const ModuleQuiz: React.FC<ModuleQuizProps> = ({ questions, moduleId, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState<Set<number>>(new Set())
  const [userAnswers, setUserAnswers] = useState<(number | string | null)[]>(
    Array(questions.length).fill(null)
  )

  const question = questions[currentQuestion]
  const isAnswered = answered.has(currentQuestion)
  const totalPages = questions.length

  const handleAnswer = (index: number | string) => {
    setUserAnswers((prev) => {
      const newAnswers = [...prev]
      newAnswers[currentQuestion] = index
      return newAnswers
    })

    const isCorrect = index === question.correct
    if (isCorrect) {
      setScore((prev) => prev + 1)
    }

    setAnswered((prev) => new Set([...prev, currentQuestion]))
  }

  const handleNext = () => {
    if (currentQuestion < totalPages - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      // Quiz terminado
      const finalScore = Math.round(((score + (userAnswers[currentQuestion] === question.correct ? 1 : 0)) / totalPages) * 100)
      onComplete?.(finalScore)
    }
  }

  const canAdvance = isAnswered

  return (
    <Card className="my-6 max-w-2xl">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold">Quiz - Módulo {moduleId}</h3>
          <span className="text-sm font-medium text-gray-600">
            Pregunta {currentQuestion + 1} de {totalPages}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-novatech-primary h-2 rounded-full transition-all"
            style={{ width: `${((currentQuestion + 1) / totalPages) * 100}%` }}
          />
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-lg font-medium mb-4">{question.question}</h4>

        {question.type === 'multiple' && question.options && (
          <div className="space-y-3">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={isAnswered}
                className={`w-full p-3 text-left rounded-lg border-2 transition ${
                  userAnswers[currentQuestion] === idx
                    ? isAnswered && idx === question.correct
                      ? 'border-novatech-success bg-green-50'
                      : 'border-novatech-alert bg-red-50'
                    : 'border-gray-200 hover:border-novatech-primary'
                } ${isAnswered ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      userAnswers[currentQuestion] === idx
                        ? 'border-novatech-primary bg-novatech-primary'
                        : 'border-gray-300'
                    }`}
                  >
                    {userAnswers[currentQuestion] === idx && (
                      <div className="w-3 h-3 rounded-full bg-white" />
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {question.type === 'boolean' && (
          <div className="grid grid-cols-2 gap-3">
            {['Verdadero', 'Falso'].map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                disabled={isAnswered}
                className={`p-4 rounded-lg border-2 font-semibold transition ${
                  userAnswers[currentQuestion] === idx
                    ? isAnswered && idx === question.correct
                      ? 'border-novatech-success bg-green-50 text-novatech-success'
                      : 'border-novatech-alert bg-red-50 text-novatech-alert'
                    : 'border-gray-200 hover:border-novatech-primary'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>

      {isAnswered && (
        <div
          className={`mb-6 p-4 rounded-lg ${
            userAnswers[currentQuestion] === question.correct
              ? 'bg-green-50 border-l-4 border-novatech-success'
              : 'bg-red-50 border-l-4 border-novatech-alert'
          }`}
        >
          <div className="flex gap-2 mb-2">
            {userAnswers[currentQuestion] === question.correct ? (
              <CheckCircle className="text-novatech-success" size={20} />
            ) : (
              <XCircle className="text-novatech-alert" size={20} />
            )}
            <p className="font-semibold">
              {userAnswers[currentQuestion] === question.correct ? '¡Correcto!' : 'Incorrecto'}
            </p>
          </div>
          <p className="text-sm">{question.explanation}</p>
        </div>
      )}

      <div className="flex justify-between">
        <button
          disabled={currentQuestion === 0}
          onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
          className="btn-secondary disabled:opacity-50"
        >
          ← Anterior
        </button>
        <button
          onClick={handleNext}
          disabled={!canAdvance}
          className="btn-primary disabled:opacity-50"
        >
          {currentQuestion === totalPages - 1 ? 'Terminar Quiz' : 'Siguiente →'}
        </button>
      </div>
    </Card>
  )
}
