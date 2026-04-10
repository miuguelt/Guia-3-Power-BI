import { useState, useEffect } from 'react'
import { quizData, QuizQuestion } from '../data/quizData'
import { Card } from './ui/Card'
import { Play, RotateCcw, Trophy, Clock, CheckCircle, XCircle, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

interface QuizSession {
  questions: QuizQuestion[]
  currentIndex: number
  score: number
  answers: (number | null)[]
  timeStarted: number
  completed: boolean
}

export function QuickPractice() {
  const [session, setSession] = useState<QuizSession | null>(null)
  const [showResults, setShowResults] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)

  const startNewSession = () => {
    // Obtener todas las preguntas disponibles
    const allQuestions: QuizQuestion[] = []
    Object.entries(quizData).forEach(([moduleId, questions]) => {
      questions.forEach((q, idx) => {
        allQuestions.push({
          ...q,
          id: `${moduleId}-${q.id}`,
          moduleId: parseInt(moduleId)
        } as QuizQuestion & { moduleId: number })
      })
    })

    // Seleccionar 5 preguntas aleatorias
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random())
    const selected = shuffled.slice(0, 5)

    setSession({
      questions: selected,
      currentIndex: 0,
      score: 0,
      answers: new Array(5).fill(null),
      timeStarted: Date.now(),
      completed: false
    })
    setShowResults(false)
    setSelectedAnswer(null)
    setShowExplanation(false)
  }

  const currentQuestion = session?.questions[session.currentIndex]
  const progress = session ? ((session.currentIndex + 1) / session.questions.length) * 100 : 0

  const handleAnswerSelect = (answerIndex: number) => {
    if (!session || showExplanation) return
    
    setSelectedAnswer(answerIndex)
    setShowExplanation(true)

    const isCorrect = answerIndex === currentQuestion?.correct
    
    setTimeout(() => {
      setSession(prev => {
        if (!prev) return null
        
        const newAnswers = [...prev.answers]
        newAnswers[prev.currentIndex] = answerIndex

        const isLastQuestion = prev.currentIndex === prev.questions.length - 1

        return {
          ...prev,
          score: isCorrect ? prev.score + 1 : prev.score,
          answers: newAnswers,
          currentIndex: isLastQuestion ? prev.currentIndex : prev.currentIndex + 1,
          completed: isLastQuestion
        }
      })

      if (session.currentIndex === session.questions.length - 1) {
        setShowResults(true)
      } else {
        setTimeout(() => {
          setSelectedAnswer(null)
          setShowExplanation(false)
        }, 500)
      }
    }, 1500)
  }

  const getScoreLabel = (score: number, total: number) => {
    const percentage = (score / total) * 100
    if (percentage >= 80) return { label: '¡Excelente!', color: 'text-green-600', bgColor: 'bg-green-50' }
    if (percentage >= 60) return { label: '¡Buen trabajo!', color: 'text-amber-600', bgColor: 'bg-amber-50' }
    return { label: 'Sigue practicando', color: 'text-red-600', bgColor: 'bg-red-50' }
  }

  if (!session) {
    return (
      <Card title="Práctica Rápida" icon={<Zap size={22} className="text-amber-500" />}>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Play size={32} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Modo Práctica Rápida</h3>
          <p className="text-gray-600 mb-6 max-w-sm mx-auto">
            Pon a prueba tus conocimientos con 5 preguntas aleatorias de cualquier módulo. 
            Sin tiempo límite, solo aprendizaje.
          </p>
          <button
            onClick={startNewSession}
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-colors flex items-center gap-2 mx-auto"
          >
            <Play size={18} />
            Comenzar Quiz
          </button>
          
          <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Trophy size={14} />
              5 preguntas
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              Sin límite
            </span>
          </div>
        </div>
      </Card>
    )
  }

  if (showResults) {
    const scoreInfo = getScoreLabel(session.score, session.questions.length)
    const timeElapsed = Math.floor((Date.now() - session.timeStarted) / 1000)
    
    return (
      <Card title="Resultados" icon={<Trophy size={22} className="text-amber-500" />}>
        <div className="text-center py-8">
          <div className={`w-20 h-20 ${scoreInfo.bgColor} ${scoreInfo.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
            <Trophy size={40} />
          </div>
          
          <h3 className={`text-2xl font-black ${scoreInfo.color} mb-2`}>
            {scoreInfo.label}
          </h3>
          
          <div className="text-5xl font-black text-gray-900 mb-2">
            {session.score}<span className="text-gray-400">/{session.questions.length}</span>
          </div>
          
          <p className="text-gray-500 mb-6">
            Completado en {Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, '0')}
          </p>

          {/* Review answers */}
          <div className="space-y-3 mb-6 text-left max-w-md mx-auto">
            {session.questions.map((q, idx) => {
              const userAnswer = session.answers[idx]
              const isCorrect = userAnswer === q.correct
              
              return (
                <div 
                  key={idx}
                  className={`p-3 rounded-xl border-2 ${
                    isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle size={18} className="text-green-500 mt-0.5" />
                    ) : (
                      <XCircle size={18} className="text-red-500 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 line-clamp-2">
                        {q.question}
                      </p>
                      {!isCorrect && (
                        <p className="text-xs text-red-600 mt-1">
                          Respuesta correcta: {q.options?.[Number(q.correct) ?? 0]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={startNewSession}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold transition-colors flex items-center gap-2"
            >
              <RotateCcw size={18} />
              Intentar de Nuevo
            </button>
            <Link
              to="/gamification"
              className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-colors"
            >
              Ver Logros
            </Link>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card 
      title={`Pregunta ${session.currentIndex + 1} de ${session.questions.length}`}
      icon={<Zap size={22} className="text-amber-500" />}
    >
      <div className="space-y-6">
        {/* Progress bar */}
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div 
            className="h-full bg-amber-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question */}
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-4">
            {currentQuestion?.question}
          </h3>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion?.options?.map((option, idx) => {
              const isSelected = selectedAnswer === idx
              const isCorrect = idx === (currentQuestion?.correct ?? 0)
              const showCorrect = showExplanation && isCorrect
              const showWrong = showExplanation && isSelected && !isCorrect

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(idx)}
                  disabled={showExplanation}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    showCorrect
                      ? 'bg-green-50 border-green-500'
                      : showWrong
                        ? 'bg-red-50 border-red-500'
                        : isSelected
                          ? 'bg-amber-50 border-amber-500'
                          : 'bg-white border-gray-200 hover:border-amber-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg font-bold flex items-center justify-center ${
                      showCorrect
                        ? 'bg-green-500 text-white'
                        : showWrong
                          ? 'bg-red-500 text-white'
                          : isSelected
                            ? 'bg-amber-500 text-white'
                            : 'bg-gray-100 text-gray-600'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <span className={`font-medium ${
                      showCorrect ? 'text-green-900' : showWrong ? 'text-red-900' : 'text-gray-700'
                    }`}>
                      {option}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div className={`p-4 rounded-xl ${
            selectedAnswer === currentQuestion?.correct
              ? 'bg-green-50 border border-green-200'
              : 'bg-amber-50 border border-amber-200'
          }`}>
            <p className={`text-sm ${
              selectedAnswer === currentQuestion?.correct ? 'text-green-800' : 'text-amber-800'
            }`}>
              <span className="font-bold">
                {selectedAnswer === currentQuestion?.correct ? '¡Correcto!' : 'Explicación:'}
              </span>
              {' '}{currentQuestion?.explanation}
            </p>
          </div>
        )}

        {/* Score */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-sm text-gray-500">
            Puntuación actual: <span className="font-bold text-amber-600">{session.score}</span>
          </span>
          <button
            onClick={() => {
              setSession(null)
              setShowResults(false)
            }}
            className="text-sm text-gray-400 hover:text-gray-600"
          >
            Cancelar
          </button>
        </div>
      </div>
    </Card>
  )
}
