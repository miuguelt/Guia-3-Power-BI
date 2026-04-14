import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { DownloadDataset } from '../components/ui/DownloadDataset'
import { CheckCircle, Circle, ArrowRight, PlayCircle, Target, Presentation, BookOpen, TrendingUp, Users, Lightbulb, Trophy } from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

// Escenarios de storytelling
interface ScenarioState {
  completed: boolean
  selectedOption: number | null
  validated: boolean
  correct: boolean | null
}

const Lab3_Storytelling = () => {
  const [activeScenario, setActiveScenario] = useState(0)
  
  const [scenarios, setScenarios] = useState<ScenarioState[]>([
    { completed: false, selectedOption: null, validated: false, correct: null },
    { completed: false, selectedOption: null, validated: false, correct: null },
    { completed: false, selectedOption: null, validated: false, correct: null },
    { completed: false, selectedOption: null, validated: false, correct: null },
  ])

  const completedCount = scenarios.filter(s => s.completed).length
  const progressPercentage = (completedCount / 4) * 100

  const validateScenario = (scenarioIndex: number, correctOption: number) => {
    const selected = scenarios[scenarioIndex].selectedOption
    const isCorrect = selected === correctOption
    
    const newScenarios = [...scenarios]
    newScenarios[scenarioIndex] = {
      ...newScenarios[scenarioIndex],
      validated: true,
      correct: isCorrect,
      completed: isCorrect
    }
    setScenarios(newScenarios)
  }

  const scenariosContent = [
    {
      title: 'Escenario 1: El CEO Quiere Respuestas',
      icon: '👔',
      difficulty: 'Intermedio',
      context: `Eres el analista de NovaTech. El CEO te ha pedido una explicación de por qué las ventas cayeron 15% en el último trimestre.

Tienes 5 minutos en la junta directa. El CEO:
• No tiene tiempo para leer tablas extensas
• Quiere saber las 3 causas principales
• Necesita ver la tendencia histórica
• Quiere comparación con competidores`,
      question: '¿Qué diseño de dashboard es más efectivo para esta presentación?',
      options: [
        { id: 1, text: 'Página con 12 gráficos detallados mostrando todas las métricas posibles', correct: false, feedback: '❌ Demasiado información. El CEO se perderá.' },
        { id: 2, text: 'Una página con: 1) KPI grande "-15%" 2) Gráfico de líneas de tendencia 3) Top 3 causas con impacto visual', correct: true, feedback: '✅ ¡Perfecto! Jerarquía clara, mensaje directo, accionable.' },
        { id: 3, text: 'Tabla detallada con todas las transacciones del trimestre', correct: false, feedback: '❌ Las tablas extensas abruman en presentaciones ejecutivas.' },
        { id: 4, text: 'Gráfico de torta mostrando distribución de ventas por región', correct: false, feedback: '❌ Una torta no explica la caída ni las causas.' }
      ],
      keyConcept: 'Storytelling Ejecutivo: 1 número claro + 1 gráfico de tendencia + 3 causas = Mensaje claro',
      tips: [
        'Los ejecutivos toman decisiones en 30 segundos',
        'Menos es más: máximo 3 insights por slide',
        'Usa colores semánticos: rojo = alerta, verde = positivo'
      ]
    },
    {
      title: 'Escenario 2: Narrativa Temporal',
      icon: '📅',
      difficulty: 'Avanzado',
      context: `Debes presentar el desempeño de 5 vendedores durante todo el año 2024.

El objetivo es mostrar:
• Quién mejoró a lo largo del año
• Quién tuvo caídas
• Quién es consistente
• Patrones estacionales`,
      question: '¿Qué combinación de visuales cuenta mejor esta historia?',
      options: [
        { id: 1, text: '5 gráficos de barras separados, uno por cada vendedor', correct: false, feedback: '❌ Difícil comparar entre vendedores cuando están separados.' },
        { id: 2, text: 'Tabla con 12 columnas (meses) × 5 filas (vendedores)', correct: false, feedback: '❌ Las tablas grandes dificultan ver patrones visuales.' },
        { id: 3, text: 'Gráfico de líneas con 5 series (vendedores) + bookmarks por trimestre + KPIs de tendencia', correct: true, feedback: '✅ ¡Ideal! Comparación directa, interactividad, y contexto temporal.' },
        { id: 4, text: 'Gráfico de barras apiladas mostrando ventas acumuladas del año', correct: false, feedback: '❌ Las barras apiladas ocultan el desempeño individual mensual.' }
      ],
      keyConcept: 'Narrativa Temporal: Las líneas muestran tendencias. Los bookmarks permiten explorar períodos específicos sin perder contexto.',
      tips: [
        'Las líneas son para tendencias, barras para comparación estática',
        'Bookmarks = storytelling interactivo',
        'Sparklines en tablas muestran tendencias compactas'
      ]
    },
    {
      title: 'Escenario 3: Descubrimiento Guiado',
      icon: '🔍',
      difficulty: 'Avanzado',
      context: `El equipo de Marketing quiere entender por qué una campaña específica funcionó muy bien en algunas regiones pero fracasó en otras.

Necesitan:
• Explorar datos por sí mismos
• Comparar regiones lado a lado
• Ver detalles sin perder el contexto general`,
      question: '¿Qué características de Power BI implementarías para este análisis exploratorio?',
      options: [
        { id: 1, text: 'Un dashboard estático con imágenes y descripciones de texto', correct: false, feedback: '❌ Los análisis exploratorios requieren interactividad.' },
        { id: 2, text: 'Drill-through desde resumen regional a detalles por ciudad + tooltips informativos + slicers de período y segmento', correct: true, feedback: '✅ ¡Perfecto! Navegación de resumen a detalle + contexto en hover + filtros flexibles.' },
        { id: 3, text: 'Exportar todos los datos a Excel para que analicen manualmente', correct: false, feedback: '❌ Defeats the purpose de tener Power BI.' },
        { id: 4, text: 'Un video grabado explicando los hallazgos', correct: false, feedback: '❌ No permite exploración personalizada ni "aha moments".' }
      ],
      keyConcept: 'Drill-through = Control de la narrativa. El usuario decide cuándo profundizar, manteniendo contexto del nivel superior.',
      tips: [
        'Drill-through debe ser intuitivo: botones visibles y claros',
        'Tooltips de página = contexto adicional sin clicks',
        'Deja que los usuarios descubran; no muestres todo de inmediato'
      ]
    },
    {
      title: 'Escenario 4: Persuasión con Datos',
      icon: '💡',
      difficulty: 'Experto',
      context: `El Director de Operaciones niega que haya problemas de eficiencia. Tú sabes que el tiempo promedio de producción ha aumentado 23% y tienes datos que lo respaldan.

Necesitas:
• Convencerlo sin confrontarlo directamente
• Mostrar el problema objetivamente
• Proponer una solución basada en datos
• Dejar espacio para que él llegue a la conclusión`,
      question: '¿Cuál es la mejor estrategia de storytelling para este caso delicado?',
      options: [
        { id: 1, text: 'Enviar un email diciendo "Los datos demuestran que tu área es ineficiente" con un gráfico agresivo', correct: false, feedback: '❌ Confrontación directa genera defensiva, no soluciones.' },
        { id: 2, text: 'Presentación mostrando: 1) Meta original vs actual 2) Benchmark de la industria 3) 3 oportunidades de mejora identificadas 4) Impacto financiero proyectado de la solución', correct: true, feedback: '✅ ¡Excelente! Factual, con benchmark externo, orientado a solución, con impacto positivo.' },
        { id: 3, text: 'Esperar a que él mismo descubra el problema sin decir nada', correct: false, feedback: '❌ Pasividad no ayuda a la organización.' },
        { id: 4, text: 'Mostrar solo el gráfico de líneas con la tendencia negativa y dejar que interprete', correct: false, feedback: '❌ Ambigüedad permite negación. Necesitas benchmark y contexto.' }
      ],
      keyConcept: 'Storytelling Persuasivo: Contexto + Benchmark + Oportunidad = Convicción sin confrontación',
      tips: [
        'Nunca culpes, siempre enfócate en la oportunidad de mejora',
        'Benchmarks externos agregan credibilidad objetiva',
        'Termina siempre con impacto financiero positivo de la solución'
      ]
    }
  ]

  const currentScenario = scenariosContent[activeScenario]

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-white/30">
            Laboratorio Práctico 3
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            Storytelling <span className="text-yellow-200">con Datos</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed mb-4">
            Aprende a narrar historias persuasivas con datos. No es solo mostrar números, 
            es guiar al audiencia a través de insights que generen acción.
          </p>
          <div className="flex items-center gap-4 text-sm font-bold text-white/80">
            <span className="flex items-center gap-2">
              <BookOpen size={18} /> Narrativa
            </span>
            <span className="flex items-center gap-2">
              <Presentation size={18} /> Presentación
            </span>
            <span className="flex items-center gap-2">
              <Lightbulb size={18} /> Persuasión
            </span>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block">
          <BookOpen size={180} />
        </div>
      </div>

      {/* Study Timer */}
      <StudyTimer moduleId={15} moduleName="Lab: Storytelling" />

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tighter">Progreso del Laboratorio</h2>
          <span className="text-2xl font-black text-orange-600">{completedCount} / 4</span>
        </div>
        <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden border border-gray-200">
          <div 
            className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-700 shadow-lg shadow-orange-500/20"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        {completedCount === 4 && (
          <div className="mt-4 p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3 animate-bounce">
            <Trophy className="text-green-600" size={24} />
            <p className="text-sm font-black text-green-700 uppercase tracking-tighter">¡Storyteller certificado! 🏆</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Scenario List Sidebar */}
        <div className="space-y-4">
          {scenariosContent.map((scenario, idx) => (
            <div
              key={idx}
              onClick={() => setActiveScenario(idx)}
              className={`p-4 rounded-2xl cursor-pointer transition-all border-2 ${
                activeScenario === idx 
                  ? 'border-orange-500 bg-orange-50' 
                  : scenarios[idx].completed 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-100 bg-white hover:border-orange-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                    scenarios[idx].completed ? 'bg-green-500 text-white' : 'bg-gray-100'
                  }`}>
                    {scenarios[idx].completed ? <CheckCircle size={20} /> : scenario.icon}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Escenario {idx + 1}</p>
                    <p className="text-xs text-gray-500">{scenario.difficulty}</p>
                  </div>
                </div>
                {scenarios[idx].completed && <CheckCircle size={20} className="text-green-500" />}
              </div>
            </div>
          ))}
        </div>

        {/* Main Scenario Content */}
        <div className="xl:col-span-2 space-y-6">
          <Card 
            title={`${currentScenario.title}`} 
            icon={<Presentation size={22} className="text-orange-600" />}
            subtitle={`Dificultad: ${currentScenario.difficulty}`}
          >
            <div className="space-y-6">
              {/* Context */}
              <div className="bg-orange-50/50 p-5 rounded-2xl border border-orange-100">
                <h4 className="text-sm font-black text-orange-900 uppercase tracking-tighter mb-3 flex items-center gap-2">
                  <BookOpen size={16} /> Contexto
                </h4>
                <p className="text-gray-700 font-medium leading-relaxed whitespace-pre-line">{currentScenario.context}</p>
              </div>

              {/* Question */}
              <div className="bg-gray-900 rounded-xl p-5">
                <h4 className="text-sm font-black text-white uppercase tracking-tighter mb-3 flex items-center gap-2">
                  <Target size={16} className="text-yellow-400" /> Pregunta
                </h4>
                <p className="text-gray-200 font-medium">{currentScenario.question}</p>
              </div>

              {/* Options */}
              <div className="space-y-3">
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter">Opciones</h4>
                {currentScenario.options.map((option) => (
                  <label
                    key={option.id}
                    className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      scenarios[activeScenario].selectedOption === option.id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-gray-100 bg-white hover:border-orange-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`scenario-${activeScenario}`}
                      checked={scenarios[activeScenario].selectedOption === option.id}
                      onChange={() => {
                        const newScenarios = [...scenarios]
                        newScenarios[activeScenario].selectedOption = option.id
                        setScenarios(newScenarios)
                      }}
                      className="mt-1 w-5 h-5 text-orange-600"
                    />
                    <span className="text-gray-700 font-medium">{option.text}</span>
                  </label>
                ))}
              </div>

              {/* Validation Result */}
              {scenarios[activeScenario].validated && (
                <div className={`p-4 rounded-2xl border-2 ${
                  scenarios[activeScenario].correct 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}>
                  <p className={`font-bold ${scenarios[activeScenario].correct ? 'text-green-700' : 'text-red-700'}`}>
                    {scenarios[activeScenario].correct 
                      ? currentScenario.options.find(o => o.correct)?.feedback
                      : '❌ No es la mejor opción. Revisa los conceptos clave.'}
                  </p>
                </div>
              )}

              {/* Key Concept (shown after validation) */}
              {scenarios[activeScenario].validated && scenarios[activeScenario].correct && (
                <div className="bg-amber-50 p-5 rounded-2xl border-2 border-amber-200">
                  <h4 className="text-sm font-black text-amber-900 uppercase tracking-tighter mb-2 flex items-center gap-2">
                    <Lightbulb size={16} /> Concepto Clave
                  </h4>
                  <p className="text-amber-800 font-medium">{currentScenario.keyConcept}</p>
                </div>
              )}

              {/* Tips */}
              {scenarios[activeScenario].validated && scenarios[activeScenario].correct && (
                <div>
                  <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3">💡 Tips de Storytelling</h4>
                  <ul className="space-y-2">
                    {currentScenario.tips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                        <ArrowRight size={14} className="text-orange-500 mt-1 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Button */}
              <button
                onClick={() => {
                  const correctOption = currentScenario.options.find(o => o.correct)?.id || 1
                  validateScenario(activeScenario, correctOption)
                }}
                disabled={scenarios[activeScenario].selectedOption === null || scenarios[activeScenario].validated}
                className="w-full py-4 bg-orange-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {scenarios[activeScenario].validated ? 'Validado' : 'Validar Respuesta'}
              </button>
            </div>
          </Card>

          {/* Pro Tip */}
          <ProTip>
            <strong>La Regla del 3-30-3:</strong> El ejecutivo debe entender tu insight en 3 segundos, explicarlo en 30 segundos, y presentar los detalles de soporte en 3 minutos si pide más información.
          </ProTip>

          {/* Video Tutorial */}
          <Card title="Video Guía" icon={<PlayCircle size={20} />} subtitle="Técnicas de storytelling aplicadas">
            <VideoTutorial 
              title="Power BI - Storytelling con Datos"
              duration="22:35"
              youtubeId="-CDYIO77BcQ"
              description="Narrativa efectiva con datos: diseñar dashboards que comunican historias claras."
            />
          </Card>

          {/* Resources */}
          <Card title="Recursos Adicionales" icon={<BookOpen size={20} />} subtitle="Para profundizar">
            <div className="grid grid-cols-1 gap-3">
              <a href="#" className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-orange-50 transition-colors">
                <TrendingUp size={16} className="text-orange-600" />
                <span className="text-xs font-bold text-gray-700">Framework: The Pyramid Principle (Minto)</span>
              </a>
              <a href="#" className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-orange-50 transition-colors">
                <Users size={16} className="text-orange-600" />
                <span className="text-xs font-bold text-gray-700">Storytelling for UX Designers</span>
              </a>
              <a href="#" className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-orange-50 transition-colors">
                <Presentation size={16} className="text-orange-600" />
                <span className="text-xs font-bold text-gray-700">Cognitive Load Theory in Dashboards</span>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Lab3_Storytelling
