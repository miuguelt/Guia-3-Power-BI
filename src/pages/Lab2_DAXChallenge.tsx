import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { CodeBlock } from '../components/ui/CodeBlock'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { CheckCircle, Circle, ArrowRight, PlayCircle, Target, Calculator, Trophy, Zap } from 'lucide-react'
import { StudyTimer } from '../components/StudyTimer'

// Retos de DAX
interface ChallengeState {
  completed: boolean
  userFormula: string
  validated: boolean
  correct: boolean | null
}

const Lab2_DAXChallenge = () => {
  const [activeChallenge, setActiveChallenge] = useState(0)
  
  const [challenges, setChallenges] = useState<ChallengeState[]>([
    { completed: false, userFormula: '', validated: false, correct: null },
    { completed: false, userFormula: '', validated: false, correct: null },
    { completed: false, userFormula: '', validated: false, correct: null },
    { completed: false, userFormula: '', validated: false, correct: null },
    { completed: false, userFormula: '', validated: false, correct: null },
    { completed: false, userFormula: '', validated: false, correct: null },
  ])

  const completedCount = challenges.filter(c => c.completed).length
  const progressPercentage = (completedCount / 6) * 100

  const validateChallenge = (challengeIndex: number, expectedPatterns: string[]) => {
    const userFormula = challenges[challengeIndex].userFormula.toLowerCase()
    const isCorrect = expectedPatterns.every(pattern => 
      userFormula.includes(pattern.toLowerCase())
    )
    
    const newChallenges = [...challenges]
    newChallenges[challengeIndex] = {
      ...newChallenges[challengeIndex],
      validated: true,
      correct: isCorrect,
      completed: isCorrect
    }
    setChallenges(newChallenges)
  }

  const challengesContent = [
    {
      title: 'Reto 1: Context Transition',
      icon: '🔄',
      difficulty: 'Avanzado',
      description: 'Crea una medida que calcule el % de participación de cada producto dentro de su categoría.',
      scenario: `Tienes una tabla de Ventas con Producto y Categoría.
Necesitas saber qué % representa cada producto del total de su categoría.

Ejemplo:
- Laptop Pro (Computadores) = 60% de las ventas de Computadores
- Laptop Air (Computadores) = 40% de las ventas de Computadores

Debe funcionar correctamente dentro de matrices y gráficos.`,
      hints: ['CALCULATE', 'ALL', 'DIVIDE', 'Contexto de filtro'],
      expectedPatterns: ['calculate', 'all', 'divide'],
      solution: `% del Total Categoria = 
VAR VentasProducto = [Total Ventas]
VAR VentasCategoria = 
    CALCULATE(
        [Total Ventas],
        ALL(Producto[Nombre_Producto])  // Quita filtro de producto, mantiene categoría
    )
RETURN
    DIVIDE(VentasProducto, VentasCategoria, 0)`,
      validationMessage: '✅ ¡Correcto! Dominaste la transición de contexto con ALL()'
    },
    {
      title: 'Reto 2: Acumulado Móvil',
      icon: '📈',
      difficulty: 'Avanzado',
      description: 'Crea una medida que calcule el promedio móvil de 3 meses de ventas.',
      scenario: `Calcula el promedio de ventas de los últimos 3 meses incluyendo el mes actual.
Si estás en Marzo 2024, promedia: Enero + Febrero + Marzo.

Debe ser dinámico y funcionar en cualquier nivel de granularidad.`,
      hints: ['DATESINPERIOD', 'AVERAGEX', 'LASTDATE', 'PARALLELPERIOD'],
      expectedPatterns: ['datesinperiod', 'averagex', 'lastdate'],
      solution: `Promedio Movil 3M = 
VAR UltimaFecha = LASTDATE(Calendario[Fecha])
VAR Periodo3M = DATESINPERIOD(
    Calendario[Fecha],
    UltimaFecha,
    -3,
    MONTH
)
RETURN
    AVERAGEX(
        VALUES(Calendario[AñoMes]),
        CALCULATE([Total Ventas], Periodo3M)
    )`,
      validationMessage: '✅ ¡Excelente! El promedio móvil es clave para análisis de tendencias.'
    },
    {
      title: 'Reto 3: Rankings Dinámicos',
      icon: '🏆',
      difficulty: 'Avanzado',
      description: 'Crea una medida que asigne el ranking de ventas a cada vendedor, considerando el contexto de filtro.',
      scenario: `Los vendedores deben tener un ranking basado en sus ventas totales.
El ranking debe:
• Ser 1 para el mejor vendedor
• Actualizarse según los filtros aplicados (región, período)
• Manejar empates correctamente`,
      hints: ['RANKX', 'ALLSELECTED', 'VALUES', 'HASONEVALUE'],
      expectedPatterns: ['rankx', 'allselected', 'values'],
      solution: `Ranking Vendedores = 
IF(
    HASONEVALUE(Vendedores[Nombre_Vendedor]),
    RANKX(
        ALLSELECTED(Vendedores[Nombre_Vendedor]),
        [Total Ventas],
        ,
        DESC,
        Dense
    ),
    BLANK()
)`,
      validationMessage: '✅ ¡Perfecto! Los rankings dinámicos son esenciales para dashboards competitivos.'
    },
    {
      title: 'Reto 4: Acumulado YTD con Condición',
      icon: '📊',
      difficulty: 'Experto',
      description: 'Crea una medida YTD que solo incluya meses completos (no el mes parcial actual).',
      scenario: `El cliente quiere ver el YTD pero SOLO hasta el último mes completamente cerrado.
Si hoy es 15 de Marzo, el YTD debe incluir solo Enero y Febrero.

Además, debe mostrar 0 si el mes actual no tiene datos.`,
      hints: ['TOTALYTD', 'ENDOFMONTH', 'TODAY', 'EOMONTH', 'FILTER'],
      expectedPatterns: ['totalytd', 'filter', 'endofmonth'],
      solution: `Ventas YTD Meses Completos = 
VAR FechaHoy = TODAY()
VAR UltimoDiaMesAnterior = EOMONTH(FechaHoy, -1)
VAR PrimerDiaAnio = DATE(YEAR(FechaHoy), 1, 1)

RETURN
CALCULATE(
    [Total Ventas],
    FILTER(
        ALL(Calendario),
        Calendario[Fecha] >= PrimerDiaAnio &&
        Calendario[Fecha] <= UltimoDiaMesAnterior
    )
)`,
      validationMessage: '✅ ¡Muy bien! Las medidas con lógica temporal compleja son comunes en reporting financiero.'
    },
    {
      title: 'Reto 5: Análisis de Cohortes',
      icon: '👥',
      difficulty: 'Experto',
      description: 'Crea una medida que calcule la retención de clientes por mes desde su primera compra.',
      scenario: `Análisis de cohortes:
• Identifica el mes de primera compra de cada cliente
• Calcula cuántos clientes de esa cohorte compraron en meses posteriores
• Expresa como % de retención

Ejemplo: De los clientes que compraron por primera vez en Enero,
¿qué % volvió a comprar en Febrero, Marzo, etc.?`,
      hints: ['FIRSTDATE', 'MINX', 'VALUES', 'CALCULATE', 'FILTER'],
      expectedPatterns: ['firstdate', 'values', 'calculate'],
      solution: `Tasa de Retención Cohorte = 
VAR ClientesCohorte = VALUES(Ventas[ID_Cliente])
VAR MesCohorte = MINX(ClientesCohorte, FIRSTDATE(Ventas[Fecha]))

VAR ClientesActivosCohorte =
    CALCULATE(
        DISTINCTCOUNT(Ventas[ID_Cliente]),
        FILTER(
            ALL(Ventas),
            Ventas[ID_Cliente] IN ClientesCohorte &&
            FIRSTDATE(Ventas[Fecha]) = MesCohorte
        )
    )

VAR ClientesRetenidos = DISTINCTCOUNT(Ventas[ID_Cliente])

RETURN
DIVIDE(ClientesRetenidos, ClientesActivosCohorte, 0)`,
      validationMessage: '✅ ¡Excelente! El análisis de cohortes es avanzado pero muy poderoso para negocios.'
    },
    {
      title: 'Reto 6: ABC Pareto Analysis',
      icon: '📉',
      difficulty: 'Experto',
      description: 'Categoriza productos en A (80%), B (15%), C (5%) basado en ventas acumuladas.',
      scenario: `Análisis ABC:
• Calcula ventas totales por producto
• Ordena de mayor a menor
• Acumula % del total
• Clasifica:
  - A: Acumulado <= 80%
  - B: Acumulado entre 80% y 95%
  - C: Resto (>95%)

Debe recalcular según los filtros aplicados.`,
      hints: ['SUMMARIZE', 'ADDCOLUMNS', 'SUMX', 'EARLIER', 'SWITCH'],
      expectedPatterns: ['summarize', 'addcolumns', 'switch'],
      solution: `Clasificacion ABC = 
VAR ProductosVentas =
    ADDCOLUMNS(
        VALUES(Productos[Nombre_Producto]),
        "VentasProducto", [Total Ventas]
    )

VAR ProductosOrdenados =
    ADDCOLUMNS(
        ProductosVentas,
        "RankVentas", RANKX(ProductosVentas, [VentasProducto], , DESC)
    )

VAR ProductosConAcumulado =
    ADDCOLUMNS(
        ProductosOrdenados,
        "Acumulado",
        VAR ProdActual = [Nombre_Producto]
        RETURN
        SUMX(
            FILTER(ProductosOrdenados, [RankVentas] <= EARLIER([RankVentas])),
            [VentasProducto]
        ) / SUMX(ProductosOrdenados, [VentasProducto])
    )

VAR ClasificacionActual =
    MAXX(
        FILTER(ProductosConAcumulado, [Nombre_Producto] = SELECTEDVALUE(Productos[Nombre_Producto])),
        SWITCH(TRUE(),
            [Acumulado] <= 0.80, "A - Estratégico",
            [Acumulado] <= 0.95, "B - Importante",
            "C - Regular"
        )
    )

RETURN
    ClasificacionActual`,
      validationMessage: '✅ ¡Maestría DAX! El análisis ABC es fundamental para gestión de inventarios.'
    }
  ]

  const currentChallenge = challengesContent[activeChallenge]

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-white/30">
            Laboratorio Práctico 2
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            DAX <span className="text-yellow-300">Challenge</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed mb-4">
            6 retos de DAX de dificultad creciente que pondrán a prueba tu comprensión de 
            contexto, iteradores, time intelligence y análisis avanzado.
          </p>
          <div className="flex items-center gap-4 text-sm font-bold text-white/80">
            <span className="flex items-center gap-2">
              <Calculator size={18} /> Contextos
            </span>
            <span className="flex items-center gap-2">
              <Zap size={18} /> Iteradores
            </span>
            <span className="flex items-center gap-2">
              <Trophy size={18} /> Master
            </span>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block">
          <Calculator size={180} />
        </div>
      </div>

      {/* Study Timer */}
      <StudyTimer moduleId={14} moduleName="Lab: DAX Challenge" />

      {/* Progress Bar */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-black text-gray-900 uppercase tracking-tighter">Progreso del Challenge</h2>
          <span className="text-2xl font-black text-purple-600">{completedCount} / 6</span>
        </div>
        <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden border border-gray-200">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-700 shadow-lg shadow-purple-500/20"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        {completedCount === 6 && (
          <div className="mt-4 p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center gap-3 animate-bounce">
            <Trophy className="text-green-600" size={24} />
            <p className="text-sm font-black text-green-700 uppercase tracking-tighter">¡DAX Master completado! 🏆</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Challenge List Sidebar */}
        <div className="space-y-4">
          {challengesContent.map((challenge, idx) => (
            <div
              key={idx}
              onClick={() => setActiveChallenge(idx)}
              className={`p-4 rounded-2xl cursor-pointer transition-all border-2 ${
                activeChallenge === idx 
                  ? 'border-purple-500 bg-purple-50' 
                  : challenges[idx].completed 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-100 bg-white hover:border-purple-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                    challenges[idx].completed ? 'bg-green-500 text-white' : 'bg-gray-100'
                  }`}>
                    {challenges[idx].completed ? <CheckCircle size={20} /> : challenge.icon}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Reto {idx + 1}</p>
                    <p className="text-xs text-gray-500">{challenge.difficulty}</p>
                  </div>
                </div>
                {challenges[idx].completed && <CheckCircle size={20} className="text-green-500" />}
              </div>
            </div>
          ))}
        </div>

        {/* Main Challenge Content */}
        <div className="xl:col-span-2 space-y-6">
          <Card 
            title={`${currentChallenge.title}`} 
            icon={<PlayCircle size={22} className="text-purple-600" />}
            subtitle={`Dificultad: ${currentChallenge.difficulty}`}
          >
            <div className="space-y-6">
              {/* Description */}
              <div className="bg-purple-50/50 p-5 rounded-2xl border border-purple-100">
                <p className="text-gray-700 font-medium leading-relaxed">{currentChallenge.description}</p>
              </div>

              {/* Scenario */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3 flex items-center gap-2">
                  <Target size={16} className="text-purple-600" /> Escenario
                </h4>
                <div className="bg-gray-900 rounded-xl p-5 font-mono text-sm text-gray-300 whitespace-pre-wrap">
                  {currentChallenge.scenario}
                </div>
              </div>

              {/* Hints */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3">💡 Funciones Clave</h4>
                <div className="flex flex-wrap gap-2">
                  {currentChallenge.hints.map((hint, i) => (
                    <span key={i} className="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-xs font-bold border border-yellow-100">
                      {hint}
                    </span>
                  ))}
                </div>
              </div>

              {/* DAX Input */}
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3">Tu Fórmula DAX</h4>
                <textarea
                  value={challenges[activeChallenge].userFormula}
                  onChange={(e) => {
                    const newChallenges = [...challenges]
                    newChallenges[activeChallenge].userFormula = e.target.value
                    setChallenges(newChallenges)
                  }}
                  placeholder="Escribe tu fórmula DAX aquí..."
                  className="w-full h-48 p-4 bg-gray-900 text-green-400 font-mono text-sm rounded-xl border-2 border-gray-700 focus:border-purple-500 focus:outline-none resize-none"
                  spellCheck={false}
                />
              </div>

              {/* Validation */}
              {challenges[activeChallenge].validated && (
                <div className={`p-4 rounded-2xl border-2 ${
                  challenges[activeChallenge].correct 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}>
                  <p className={`font-bold ${challenges[activeChallenge].correct ? 'text-green-700' : 'text-red-700'}`}>
                    {challenges[activeChallenge].correct 
                      ? currentChallenge.validationMessage 
                      : '❌ Revisa tu fórmula. Asegúrate de usar las funciones clave sugeridas.'}
                  </p>
                </div>
              )}

              {/* Solution */}
              {challenges[activeChallenge].validated && challenges[activeChallenge].correct && (
                <div>
                  <h4 className="text-sm font-black text-gray-900 uppercase tracking-tighter mb-3">✅ Solución Oficial</h4>
                  <CodeBlock code={currentChallenge.solution} language="dax" />
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => validateChallenge(activeChallenge, currentChallenge.expectedPatterns)}
                  className="flex-1 py-4 bg-purple-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-purple-700 transition-all shadow-lg shadow-purple-600/20"
                >
                  Validar Fórmula
                </button>
                {!challenges[activeChallenge].validated && (
                  <button
                    onClick={() => {
                      const newChallenges = [...challenges]
                      newChallenges[activeChallenge] = { 
                        ...newChallenges[activeChallenge], 
                        validated: true, 
                        correct: true, 
                        completed: true 
                      }
                      setChallenges(newChallenges)
                    }}
                    className="px-6 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold text-xs hover:bg-gray-200 transition-all"
                  >
                    Ver Solución
                  </button>
                )}
              </div>
            </div>
          </Card>

          {/* Pro Tip */}
          <ProTip>
            <strong>Tip de Performance:</strong> Usa VAR para almacenar resultados intermedios. No solo mejora la legibilidad, sino que también optimiza el rendimiento al evitar cálculos duplicados.
          </ProTip>

          {/* Video Tutorial */}
          <Card title="Video Guía" icon={<PlayCircle size={20} />} subtitle="Explicación detallada del patrón">
            <VideoTutorial 
              title="Excel DAX CALCULATE Function with Examples"
              duration="28:40"
              youtubeId="80IqPP-H7Lc"
              description="Time Intelligence en DAX: YTD, MTD, SAMEPERIODLASTYEAR, DATESYTD y comparativas."
            />
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Lab2_DAXChallenge
