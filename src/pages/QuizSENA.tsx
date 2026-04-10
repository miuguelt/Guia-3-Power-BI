import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { senaQuizData, getMixedQuiz, getQuestionsByCategory, SENAQuestion } from '../data/quizDataSENA'
import { 
  CheckCircle, XCircle, Trophy, BookOpen, 
  Target, Clock, RotateCcw, Award,
  ListChecks, Layers, Zap, PieChart,
  ChevronRight, ArrowLeft, Info, HelpCircle
} from 'lucide-react'

interface QuizResult {
  questionId: number
  correct: boolean
  selectedAnswer: number
}

const QuizSENA = () => {
  const [mode, setMode] = useState<'menu' | 'quiz' | 'results'>('menu')
  const [questions, setQuestions] = useState<SENAQuestion[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [results, setResults] = useState<QuizResult[]>([])
  const [showExplanation, setShowExplanation] = useState(false)

  const startMixedQuiz = () => {
    setQuestions(getMixedQuiz(20))
    setMode('quiz')
    setCurrentQuestion(0)
    setResults([])
    setSelectedAnswer(null)
    setShowExplanation(false)
  }

  const startCategoryQuiz = (category: string) => {
    const catQuestions = getQuestionsByCategory(category)
    setQuestions(catQuestions.sort(() => 0.5 - Math.random()).slice(0, 15))
    setMode('quiz')
    setCurrentQuestion(0)
    setResults([])
    setSelectedAnswer(null)
    setShowExplanation(false)
  }

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return

    setSelectedAnswer(answerIndex)
    const isCorrect = answerIndex === questions[currentQuestion].correctAnswer

    setResults([...results, {
      questionId: questions[currentQuestion].id,
      correct: isCorrect,
      selectedAnswer: answerIndex
    }])

    setShowExplanation(true)
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      setMode('results')
    }
  }

  const resetQuiz = () => {
    setMode('menu')
    setQuestions([])
    setCurrentQuestion(0)
    setResults([])
    setSelectedAnswer(null)
    setShowExplanation(false)
  }

  const correctCount = results.filter(r => r.correct).length
  const percentage = results.length > 0 ? Math.round((correctCount / results.length) * 100) : 0

  if (mode === 'menu') {
    return (
      <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Hero Header */}
        <div className="bg-gray-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl">
            <div className="bg-novatech-primary/20 text-novatech-primary text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-novatech-primary/30">
              Certificación SENA
            </div>
            <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
              Quiz de <span className="text-novatech-primary">Conocimientos</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-0">
              Valida tu comprensión técnica del material oficial del SENA. 40 preguntas 
              especializadas que cubren el ciclo completo de Business Intelligence.
            </p>
          </div>
          <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block text-novatech-primary">
            <ListChecks size={180} />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          <div className="xl:col-span-2 space-y-8">
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center">
                <div className="text-2xl font-black text-gray-900 mb-1">{senaQuizData.length}</div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-tight">Total Banco</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center">
                <div className="text-2xl font-black text-green-600 mb-1">{senaQuizData.filter(q => q.category === 'DAX').length}</div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-tight">DAX</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center">
                <div className="text-2xl font-black text-orange-600 mb-1">{senaQuizData.filter(q => q.category === 'PowerQuery').length}</div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-tight">Power Query</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm text-center">
                <div className="text-2xl font-black text-purple-600 mb-1">{senaQuizData.filter(q => q.category === 'Visualizacion').length}</div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-tight">Viz.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card title="Quiz Mezclado" icon={<RotateCcw size={20} />} subtitle="Evaluación General">
                <p className="text-sm text-gray-500 mb-6 font-medium leading-relaxed">
                  Enfrenta 20 preguntas aleatorias de todas las categorías. Ideal para medir tu 
                  preparación para el examen final.
                </p>
                <button
                  onClick={startMixedQuiz}
                  className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-novatech-primary transition-all shadow-lg shadow-novatech-primary/10"
                >
                  Iniciar Desafío
                </button>
              </Card>

              <Card title="Entrenamiento Dirigido" icon={<Target size={20} />} subtitle="Por Categoría">
                <div className="grid grid-cols-1 gap-3">
                  <button onClick={() => startCategoryQuiz('DAX')} className="flex items-center justify-between p-3 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group">
                    <span className="text-xs font-bold text-green-700">DAX Profesional</span>
                    <ChevronRight size={14} className="text-green-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button onClick={() => startCategoryQuiz('PowerQuery')} className="flex items-center justify-between p-3 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors group">
                    <span className="text-xs font-bold text-orange-700">ETL Power Query</span>
                    <ChevronRight size={14} className="text-orange-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button onClick={() => startCategoryQuiz('Visualizacion')} className="flex items-center justify-between p-3 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors group">
                    <span className="text-xs font-bold text-purple-700">Visualización & UX</span>
                    <ChevronRight size={14} className="text-purple-400 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </Card>
            </div>
          </div>

          <div className="space-y-8">
            <Card title="Niveles SENA" icon={<Layers size={20} />} subtitle="Dificultad">
              <div className="space-y-4">
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-xs font-black text-green-600 uppercase mb-1">Básico</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Conceptos teóricos y definiciones esenciales del material.</p>
                </div>
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-xs font-black text-yellow-600 uppercase mb-1">Intermedio</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Aplicación de funciones DAX y transformaciones ETL.</p>
                </div>
                <div className="p-4 bg-white border border-gray-50 rounded-2xl shadow-sm">
                  <h4 className="text-xs font-black text-red-600 uppercase mb-1">Avanzado</h4>
                  <p className="text-[10px] text-gray-500 font-medium">Optimización, seguridad RLS y lógica de negocio compleja.</p>
                </div>
              </div>
            </Card>

            <Card title="Instrucciones" icon={<Info size={20} />} subtitle="Reglas">
              <ul className="space-y-3">
                <li className="text-[10px] font-bold text-gray-600 flex items-center gap-2">
                  <div className="w-1 h-1 bg-novatech-primary rounded-full" />
                  70% mínimo para aprobar.
                </li>
                <li className="text-[10px] font-bold text-gray-600 flex items-center gap-2">
                  <div className="w-1 h-1 bg-novatech-primary rounded-full" />
                  Explicación inmediata tras cada respuesta.
                </li>
                <li className="text-[10px] font-bold text-gray-600 flex items-center gap-2">
                  <div className="w-1 h-1 bg-novatech-primary rounded-full" />
                  Preguntas basadas 100% en guías SENA.
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  if (mode === 'quiz' && questions.length > 0) {
    const question = questions[currentQuestion]
    const progress = ((currentQuestion + 1) / questions.length) * 100

    return (
      <div className="p-8 max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex items-center justify-between">
          <button onClick={resetQuiz} className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest hover:text-gray-900 transition-colors">
            <ArrowLeft size={14} /> Salir
          </button>
          <div className="flex items-center gap-4">
            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
              question.difficulty === 'Basico' ? 'bg-green-100 text-green-700' :
              question.difficulty === 'Intermedio' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {question.difficulty}
            </span>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pregunta {currentQuestion + 1} / {questions.length}</span>
          </div>
        </div>

        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden border border-gray-200">
          <div className="h-full bg-novatech-primary transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>

        <Card className="!p-10">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-2xl bg-gray-900 flex items-center justify-center text-white flex-shrink-0">
                <HelpCircle size={20} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight leading-tight pt-1">{question.question}</h2>
            </div>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect = index === question.correctAnswer
                
                let btnStyle = "w-full p-5 text-left rounded-[1.5rem] border-2 transition-all flex items-center gap-4 group "
                if (selectedAnswer === null) btnStyle += "border-gray-100 hover:border-novatech-primary/30 hover:bg-gray-50"
                else if (isCorrect) btnStyle += "border-green-500 bg-green-50 shadow-lg shadow-green-200/20"
                else if (isSelected) btnStyle += "border-red-500 bg-red-50 shadow-lg shadow-red-200/20"
                else btnStyle += "border-gray-50 opacity-40"

                return (
                  <button key={index} onClick={() => handleAnswer(index)} disabled={selectedAnswer !== null} className={btnStyle}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-colors ${
                      isSelected || (selectedAnswer !== null && isCorrect) ? 'bg-white shadow-sm' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="flex-1 text-sm font-bold text-gray-700">{option}</span>
                    {selectedAnswer !== null && isCorrect && <CheckCircle size={20} className="text-green-600" />}
                    {selectedAnswer !== null && isSelected && !isCorrect && <XCircle size={20} className="text-red-600" />}
                  </button>
                )
              })}
            </div>

            {showExplanation && (
              <div className="p-6 rounded-[2rem] bg-gray-900 text-white animate-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-white/10 rounded-xl text-novatech-primary">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-novatech-primary mb-1">Fundamento Técnico</p>
                    <p className="text-sm font-medium leading-relaxed text-gray-300">{question.explanation}</p>
                  </div>
                </div>
                <button
                  onClick={nextQuestion}
                  className="w-full mt-6 py-4 bg-white text-gray-900 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-novatech-primary hover:text-white transition-all"
                >
                  {currentQuestion < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
                </button>
              </div>
            )}
          </div>
        </Card>
      </div>
    )
  }

  if (mode === 'results') {
    const passed = percentage >= 70

    return (
      <div className="p-8 max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
        <div className={`rounded-[3rem] p-12 text-center text-white relative overflow-hidden shadow-2xl ${passed ? 'bg-green-600' : 'bg-gray-900'}`}>
          <div className="relative z-10">
            <div className="mx-auto w-24 h-24 rounded-full bg-white/20 flex items-center justify-center mb-6 backdrop-blur-xl">
              {passed ? <Trophy size={48} /> : <Target size={48} />}
            </div>
            <h2 className="text-5xl font-black tracking-tighter mb-2">{passed ? '¡Aprobado!' : 'Sigue Intentando'}</h2>
            <p className="text-lg opacity-80 font-medium">{passed ? 'Has demostrado dominio sobre el material SENA.' : 'Revisa los conceptos y vuelve a intentarlo.'}</p>
          </div>
          <div className="absolute top-0 right-0 p-8 opacity-10"><Award size={180} /></div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm text-center">
            <div className="text-4xl font-black text-gray-900 mb-1">{correctCount}</div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Correctas</p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm text-center">
            <div className="text-4xl font-black text-red-500 mb-1">{questions.length - correctCount}</div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Erróneas</p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm text-center">
            <div className={`text-4xl font-black mb-1 ${passed ? 'text-green-600' : 'text-orange-500'}`}>{percentage}%</div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Puntaje</p>
          </div>
        </div>

        <div className="flex gap-4">
          <button onClick={resetQuiz} className="flex-1 py-5 bg-gray-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-novatech-primary transition-all shadow-xl shadow-novatech-primary/10 flex items-center justify-center gap-3">
            <RotateCcw size={18} /> Intentar Nuevo Quiz
          </button>
        </div>
      </div>
    )
  }

  return null
}

export default QuizSENA
