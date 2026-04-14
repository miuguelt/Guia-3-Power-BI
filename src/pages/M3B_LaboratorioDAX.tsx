import { useState, useEffect } from 'react'
import { Card } from '../components/ui/Card'
import { ProTip } from '../components/ui/ProTip'
import { CodeBlock } from '../components/ui/CodeBlock'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { useProgressStore } from '../store/progress'
import { novatechData } from '../data/novatech'
import { CheckCircle, Circle, Play, BookOpen, Target, ArrowRight, RotateCcw, Trophy, PlayCircle } from 'lucide-react'

// Tipo para el estado de cada estación
interface StationState {
  completed: boolean
  userAnswer: string
  validated: boolean
  correct: boolean | null
}

// Datos de prueba simplificados para ejercicios
const sampleVentas = [
  { ID_Venta: 'V001', Producto: 'Laptop', Territorio: 'Norte', Ventas: 2500000, Cantidad: 2, Costo: 1500000, Descuento: 0.05 },
  { ID_Venta: 'V002', Producto: 'Mouse', Territorio: 'Sur', Ventas: 180000, Cantidad: 1, Costo: 72000, Descuento: 0 },
  { ID_Venta: 'V003', Producto: 'Teclado', Territorio: 'Norte', Ventas: 540000, Cantidad: 3, Costo: 216000, Descuento: 0.10 },
  { ID_Venta: 'V004', Producto: 'Monitor', Territorio: 'Este', Ventas: 225000, Cantidad: 5, Costo: 90000, Descuento: 0 },
  { ID_Venta: 'V005', Producto: 'Webcam', Territorio: 'Norte', Ventas: 190000, Cantidad: 2, Costo: 76000, Descuento: 0 },
  { ID_Venta: 'V006', Producto: 'SSD', Territorio: 'Oeste', Ventas: 750000, Cantidad: 3, Costo: 375000, Descuento: 0.05 },
  { ID_Venta: 'V007', Producto: 'Laptop', Territorio: 'Norte', Ventas: 5000000, Cantidad: 2, Costo: 3000000, Descuento: 0 },
  { ID_Venta: 'V008', Producto: 'Mouse', Territorio: 'Sur', Ventas: 480000, Cantidad: 4, Costo: 192000, Descuento: 0.15 },
]

const M3B_LaboratorioDAX = () => {
  const updateModuleProgress = useProgressStore((s) => s.updateModuleProgress)
  const [activeStation, setActiveStation] = useState(0)
  const [showCompletionModal, setShowCompletionModal] = useState(false)
  
  // Estado de las 8 estaciones
  const [stations, setStations] = useState<StationState[]>([
    { completed: false, userAnswer: '', validated: false, correct: null },
    { completed: false, userAnswer: '', validated: false, correct: null },
    { completed: false, userAnswer: '', validated: false, correct: null },
    { completed: false, userAnswer: '', validated: false, correct: null },
    { completed: false, userAnswer: '', validated: false, correct: null },
    { completed: false, userAnswer: '', validated: false, correct: null },
    { completed: false, userAnswer: '', validated: false, correct: null },
    { completed: false, userAnswer: '', validated: false, correct: null },
  ])

  const completedCount = stations.filter(s => s.completed).length
  const progressPercentage = (completedCount / 8) * 100

  // Marcar módulo como completado cuando todas las estaciones estén listas
  useEffect(() => {
    if (completedCount === 8) {
      updateModuleProgress(10, { completed: true, quizScore: 100 })
      setShowCompletionModal(true)
    }
  }, [completedCount, updateModuleProgress])

  // Validar respuesta del usuario
  const validateAnswer = (stationIndex: number, expectedAnswer: string | string[]) => {
    const userAns = stations[stationIndex].userAnswer.trim().toLowerCase()
    const expected = Array.isArray(expectedAnswer) 
      ? expectedAnswer.map(a => a.toLowerCase()) 
      : [expectedAnswer.toLowerCase()]
    
    const isCorrect = expected.some(exp => userAns.includes(exp) || exp.includes(userAns))
    
    const newStations = [...stations]
    newStations[stationIndex] = {
      ...newStations[stationIndex],
      validated: true,
      correct: isCorrect,
      completed: isCorrect
    }
    setStations(newStations)
  }

  const resetStation = (index: number) => {
    const newStations = [...stations]
    newStations[index] = { completed: false, userAnswer: '', validated: false, correct: null }
    setStations(newStations)
  }

  const stationsContent = [
    {
      title: 'Estación 1: SUM vs SUMX',
      icon: '🔢',
      theory: `SUM y SUMX son funciones de agregación, pero operan de forma fundamentalmente diferente:

• SUM: Agrega valores de una columna directamente. Solo puede sumar una columna existente.
• SUMX: Es una función de iteración. Recorre fila por fila, evalúa una expresión en cada fila, y luego suma los resultados.

¿Cuándo usar cada una?
• Usa SUM cuando ya tienes la columna con los valores a sumar.
• Usa SUMX cuando necesitas calcular algo por fila antes de sumar (ej: Cantidad × Precio).`,
      example: `// SUM - Simple agregación
Total Ventas = SUM(Ventas[Ventas])

// SUMX - Iteración con cálculo
Costo Total = SUMX(
    Productos,
    Productos[Cantidad] * Productos[Precio Unitario]
)`,
      exercise: '¿Cuál función usarías para calcular el "Ingreso Total" si tienes columnas de Cantidad y PrecioUnitario?',
      expectedAnswer: ['sumx', 'sumx()'],
      hint: 'Necesitas multiplicar Cantidad × PrecioUnitario por cada fila antes de sumar.',
      validation: 'Correcto! SUMX es la función adecuada porque necesitas realizar un cálculo (Cantidad × Precio) en cada fila antes de agregar.'
    },
    {
      title: 'Estación 2: CALCULATE',
      icon: '🧮',
      theory: `CALCULATE es la función más poderosa de DAX. Evalúa una expresión en un contexto de filtro modificado.

Sintaxis:
CALCULATE(<expresión>, <filtro1>, [filtro2], ...)

Usos principales:
• Anular filtros existentes
• Agregar nuevos filtros
• Modificar el contexto de evaluación

Es la función clave para análisis comparativos y métricas contextuales.`,
      example: `// Ventas solo para el territorio "Norte"
Ventas Norte = CALCULATE(
    [Total Ventas],
    Ventas[Territorio] = "Norte"
)

// Ventas del año anterior
Ventas Año Anterior = CALCULATE(
    [Total Ventas],
    SAMEPERIODLASTYEAR(Ventas[Fecha])
)`,
      exercise: 'Escribe la fórmula DAX para calcular "Ventas Sur" usando CALCULATE (asumiendo que [Total Ventas] ya existe).',
      expectedAnswer: ['calculate([total ventas], ventas[territorio] = "sur")', 'calculate([total ventas],\'ventas\'[territorio]="sur")'],
      hint: 'Sigue la sintaxis: CALCULATE([Medida], Tabla[Columna] = "Valor")',
      validation: '¡Perfecto! CALCULATE modifica el contexto para filtrar solo el territorio Sur.'
    },
    {
      title: 'Estación 3: IF - Lógica Condicional',
      icon: '🔀',
      theory: `La función IF evalúa una condición lógica y devuelve un valor si es verdadera, y otro si es falsa.

Sintaxis:
IF(<condición>, <valor_si_verdadero>, [valor_si_falso])

Usos comunes:
• Clasificar datos (Alto/Bajo, Aprobado/Reprobado)
• Asignar categorías según umbrales
• Crear banderas o indicadores binarios

Se usa tanto en medidas como en columnas calculadas.`,
      example: `// Columna calculada: Clasificar ventas
Clasificación = IF(
    Ventas[Ventas] > 200000,
    "Gran Venta",
    "Venta Regular"
)

// Medida con IF anidado
Descuento Aplicado = IF(
    [Total Ventas] > 1000000,
    [Total Ventas] * 0.10,
    IF([Total Ventas] > 500000, [Total Ventas] * 0.05, 0)
)`,
      exercise: 'Crea una columna calculada que clasifique como "VIP" si Ventas > 1,000,000, y "Regular" en caso contrario.',
      expectedAnswer: ['if(ventas[ventas] > 1000000, "vip", "regular")', 'if(\'ventas\'[ventas] > 1000000, "vip", "regular")'],
      hint: 'Usa IF con la condición Ventas > 1000000, valor "VIP", else "Regular".',
      validation: '¡Correcto! IF es ideal para clasificaciones binarias. Para múltiples categorías, considera usar SWITCH.'
    },
    {
      title: 'Estación 4: COUNTROWS',
      icon: '📊',
      theory: `COUNTROWS cuenta el número de filas en una tabla o tabla filtrada.

Sintaxis:
COUNTROWS(<tabla>)

Diferencia con COUNT:
• COUNTROWS(Tabla): Cuenta TODAS las filas de la tabla
• COUNT(Tabla[Columna]): Cuenta valores NO VACÍOS en la columna

COUNTROWS se usa frecuentemente con CALCULATE para contar filas que cumplen condiciones específicas.`,
      example: `// Total de transacciones
Total Transacciones = COUNTROWS(Ventas)

// Transacciones con descuento
Transacciones con Descuento = CALCULATE(
    COUNTROWS(Ventas),
    Ventas[Descuento] > 0
)

// Transacciones de un territorio específico
Transacciones Norte = CALCULATE(
    COUNTROWS(Ventas),
    Ventas[Territorio] = "Norte"
)`,
      exercise: 'Escribe la fórmula para contar transacciones donde Ventas > 500,000.',
      expectedAnswer: ['calculate(countrows(ventas), ventas[ventas] > 500000)', 'calculate(countrows(\'ventas\'), ventas[ventas] > 500000)'],
      hint: 'Combina CALCULATE + COUNTROWS con el filtro de ventas > 500000.',
      validation: '¡Excelente! COUNTROWS con CALCULATE permite contar filas que cumplen condiciones específicas.'
    },
    {
      title: 'Estación 5: AVERAGEX',
      icon: '📈',
      theory: `AVERAGEX es una función de iteración que calcula el promedio de una expresión evaluada fila por fila.

Sintaxis:
AVERAGEX(<tabla>, <expresión>)

Diferencia con AVERAGE:
• AVERAGE(Columna): Promedio simple de valores en una columna existente
• AVERAGEX(Tabla, Expresión): Evalúa una expresión por cada fila, luego promedia los resultados

Usa AVERAGEX cuando necesites calcular algo por fila antes de promediar.`,
      example: `// Promedio simple (columna existe)
Precio Promedio = AVERAGE(Productos[Precio Unitario])

// Promedio con cálculo por fila (iteración)
Margen Promedio = AVERAGEX(
    Ventas,
    (Ventas[Ventas] - Ventas[Costo]) / Ventas[Ventas]
)

// Promedio filtrado
Promedio Venta Norte = AVERAGEX(
    FILTER(Ventas, Ventas[Territorio] = "Norte"),
    Ventas[Ventas]
)`,
      exercise: 'Escribe AVERAGEX para calcular el promedio de ganancia (Ventas - Costo) por transacción.',
      expectedAnswer: ['averagex(ventas, ventas[ventas] - ventas[costo])', 'averagex(\'ventas\', \'ventas\'[ventas] - \'ventas\'[costo])'],
      hint: 'La expresión a evaluar es: Ventas[Ventas] - Ventas[Costo]',
      validation: '¡Correcto! AVERAGEX evalúa la ganancia fila por fila y luego calcula el promedio.'
    },
    {
      title: 'Estación 6: MAX, MAXX, MIN, MINX',
      icon: '⬆️⬇️',
      theory: `Estas funciones encuentran valores extremos (máximos y mínimos).

• MAX(Columna): Valor máximo de una columna
• MIN(Columna): Valor mínimo de una columna
• MAXX(Tabla, Expresión): Máximo de una expresión evaluada fila por fila
• MINX(Tabla, Expresión): Mínimo de una expresión evaluada fila por fila

Usa MAX/MIN para valores directos, MAXX/MINX cuando necesites calcular antes de encontrar el extremo.`,
      example: `// Venta máxima directa
Venta Máxima = MAX(Ventas[Ventas])

// Venta mínima directa
Venta Mínima = MIN(Ventas[Ventas])

// Margen máximo calculado
Margen Máximo = MAXX(
    Ventas,
    (Ventas[Ventas] - Ventas[Costo]) / Ventas[Ventas]
)

// Valor máximo del inventario
Valor Máximo Inventario = MAXX(
    Productos,
    Productos[Cantidad] * Productos[Precio Unitario]
)`,
      exercise: 'Escribe MAXX para encontrar la venta más grande en el territorio "Norte".',
      expectedAnswer: ['maxx(filter(ventas, ventas[territorio] = "norte"), ventas[ventas])', 'maxx(filter(\'ventas\', ventas[territorio]="norte"), ventas[ventas])'],
      hint: 'Necesitas FILTER para seleccionar solo el territorio Norte, luego MAXX para encontrar el máximo.',
      validation: '¡Perfecto! MAXX con FILTER permite encontrar el máximo en un subconjunto de datos.'
    },
    {
      title: 'Estación 7: SWITCH',
      icon: '🎚️',
      theory: `SWITCH evalúa una expresión contra una lista de valores y devuelve el resultado correspondiente.

Sintaxis:
SWITCH(<expresión>, <valor1>, <resultado1>, [<valor2>, <resultado2>, ...], [<else>])

Ventajas sobre IF anidado:
• Más legible con múltiples condiciones
• Mejor rendimiento
• Sintaxis más limpia

Para clasificaciones con múltiples categorías, SWITCH es la mejor opción.`,
      example: `// Clasificación con SWITCH
Categoría Venta = SWITCH(
    TRUE(),
    Ventas[Ventas] >= 5000000, "Premium",
    Ventas[Ventas] >= 2000000, "Gold",
    Ventas[Ventas] >= 500000, "Silver",
    "Bronze"
)

// Rangos de población (del proyecto demográfico)
Rango Población = SWITCH(
    TRUE(),
    Datos[Población] <= 25000000, "0-25 M",
    Datos[Población] <= 50000000, "25-50 M",
    Datos[Población] <= 75000000, "50-75 M",
    Datos[Población] <= 100000000, "75-100 M",
    "100M+"
)`,
      exercise: 'Escribe SWITCH para clasificar: >=3M="Alto", >=1M="Medio", >=500K="Bajo", else="Muy Bajo".',
      expectedAnswer: ['switch(true(), ventas[ventas] >= 3000000, "alto", ventas[ventas] >= 1000000, "medio", ventas[ventas] >= 500000, "bajo", "muy bajo")'],
      hint: 'Usa SWITCH(TRUE(), condición1, "resultado1", condición2, "resultado2", ..., "else")',
      validation: '¡Excelente! SWITCH con TRUE() permite múltiples condiciones de forma elegante.'
    },
    {
      title: 'Estación 8: Ejercicio Integrador - Territorio Norte',
      icon: '🏆',
      theory: `Ejercicio integrador que combina múltiples funciones DAX.

Contexto: Analizar la eficiencia de ventas en el Territorio Norte usando los datos de muestra.

Debes crear 6 medidas:
1. Total Ventas (SUM)
2. Ventas Territorio Norte (CALCULATE)
3. Promedio Venta Norte (AVERAGEX + FILTER)
4. Transacciones Norte (COUNTROWS + CALCULATE)
5. Venta Máxima Norte (MAXX + FILTER)
6. Clasificación de Venta (IF o SWITCH en columna calculada)

Datos esperados (según la guía SENA):
• Total Ventas: ~162,757,000
• Ventas Norte: ~100,089,000
• Promedio Venta Norte: ~166,815
• Transacciones Norte: 600`,
      example: `// Solución completa (6 medidas)

// 1. Total Ventas
[Total Ventas] = SUM(Ventas[Ventas])

// 2. Ventas Norte
[Ventas Norte] = CALCULATE([Total Ventas], Ventas[Territorio] = "Norte")

// 3. Promedio Venta Norte
[Promedio Venta Norte] = AVERAGEX(
    FILTER(Ventas, Ventas[Territorio] = "Norte"),
    Ventas[Ventas]
)

// 4. Transacciones Norte
[Transacciones Norte] = CALCULATE(COUNTROWS(Ventas), Ventas[Territorio] = "Norte")

// 5. Venta Máxima Norte
[Venta Máxima Norte] = MAXX(
    FILTER(Ventas, Ventas[Territorio] = "Norte"),
    Ventas[Ventas]
)

// 6. Clasificación (columna calculada)
Clasificación = IF(Ventas[Ventas] > 200000, "Gran Venta", "Venta Regular")`,
      exercise: '¿Cuál es el valor esperado de "Ventas Norte" según la guía SENA (aproximado)?',
      expectedAnswer: ['100089000', '100,089,000', '100 millones', '100089'],
      hint: 'Según la guía SENA, el valor esperado es aproximadamente 100,089,000.',
      validation: '¡Correcto! Según la guía SENA, Ventas Territorio Norte = 100,089,000. Has completado el laboratorio.'
    }
  ]

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-4">🧪 Laboratorio DAX - Guía SENA</h1>
        <p className="text-lg opacity-90 mb-4">
          8 estaciones prácticas para dominar las funciones DAX esenciales según el material del SENA.
          Completa cada estación para fortalecer tus habilidades en análisis de datos.
        </p>
        <div className="flex items-center gap-4">
          <div className="bg-white/20 rounded-full px-4 py-2">
            <span className="font-semibold">Progreso: {completedCount}/8 estaciones</span>
          </div>
          <div className="flex-1 bg-white/20 rounded-full h-3">
            <div 
              className="bg-white h-3 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Navegación de Estaciones */}
      <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
        {stationsContent.map((station, index) => (
          <button
            key={index}
            onClick={() => setActiveStation(index)}
            className={`p-3 rounded-lg text-center transition-all ${
              activeStation === index 
                ? 'bg-blue-600 text-white shadow-lg' 
                : stations[index].completed
                ? 'bg-green-100 text-green-700 border-2 border-green-500'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            <div className="text-2xl mb-1">{station.icon}</div>
            <div className="text-xs font-semibold">{index + 1}</div>
            {stations[index].completed && <CheckCircle className="w-4 h-4 mx-auto mt-1" />}
          </button>
        ))}
      </div>

      {/* Contenido de la Estación Activa */}
      <Card title={`${stationsContent[activeStation].icon} ${stationsContent[activeStation].title}`}>
        <div className="space-y-6">
          {/* Teoría */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="font-semibold text-blue-900 flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5" />
              Teoría
            </h3>
            <div className="text-blue-800 whitespace-pre-line">
              {stationsContent[activeStation].theory}
            </div>
          </div>

          {/* Ejemplo */}
          <div>
            <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-3">
              <Play className="w-5 h-5" />
              Ejemplo
            </h3>
            <CodeBlock 
              code={stationsContent[activeStation].example}
              language="dax"
              copyable={true}
            />
          </div>

          {/* Ejercicio */}
          <div className="bg-amber-50 rounded-lg p-6 border-l-4 border-amber-500">
            <h3 className="font-semibold text-amber-900 flex items-center gap-2 mb-3">
              <Target className="w-5 h-5" />
              Tu Turno - Ejercicio
            </h3>
            <p className="text-amber-800 mb-4">{stationsContent[activeStation].exercise}</p>
            
            {/* Input de respuesta */}
            <div className="space-y-3">
              <textarea
                value={stations[activeStation].userAnswer}
                onChange={(e) => {
                  const newStations = [...stations]
                  newStations[activeStation] = {
                    ...newStations[activeStation],
                    userAnswer: e.target.value,
                    validated: false,
                    correct: null
                  }
                  setStations(newStations)
                }}
                placeholder="Escribe tu fórmula DAX aquí..."
                className="w-full p-3 border rounded-lg font-mono text-sm focus:ring-2 focus:ring-amber-500"
                rows={3}
                disabled={stations[activeStation].completed}
              />
              
              {/* Botones de acción */}
              <div className="flex gap-3">
                {!stations[activeStation].completed ? (
                  <button
                    onClick={() => validateAnswer(activeStation, stationsContent[activeStation].expectedAnswer)}
                    disabled={!stations[activeStation].userAnswer.trim()}
                    className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:opacity-50 flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Validar Respuesta
                  </button>
                ) : (
                  <button
                    onClick={() => resetStation(activeStation)}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reintentar
                  </button>
                )}
              </div>

              {/* Feedback */}
              {stations[activeStation].validated && (
                <div className={`p-4 rounded-lg ${
                  stations[activeStation].correct 
                    ? 'bg-green-100 text-green-800 border border-green-300' 
                    : 'bg-red-100 text-red-800 border border-red-300'
                }`}>
                  {stations[activeStation].correct ? (
                    <div className="flex items-center gap-2">
                      <Trophy className="w-5 h-5" />
                      <span>{stationsContent[activeStation].validation}</span>
                    </div>
                  ) : (
                    <div>
                      <p className="font-semibold mb-2">Respuesta incorrecta. Pista:</p>
                      <p>{stationsContent[activeStation].hint}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Navegación entre estaciones */}
          <div className="flex justify-between pt-4 border-t">
            <button
              onClick={() => setActiveStation(Math.max(0, activeStation - 1))}
              disabled={activeStation === 0}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-30 flex items-center gap-2"
            >
              ← Anterior
            </button>
            <button
              onClick={() => setActiveStation(Math.min(7, activeStation + 1))}
              disabled={activeStation === 7}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
            >
              Siguiente →
            </button>
          </div>
        </div>
      </Card>

      {/* Tabla de datos de muestra */}
      <Card title="📋 Datos de Muestra para Práctica">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 text-left">ID_Venta</th>
                <th className="p-2 text-left">Producto</th>
                <th className="p-2 text-left">Territorio</th>
                <th className="p-2 text-right">Ventas</th>
                <th className="p-2 text-right">Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {sampleVentas.map((v, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="p-2">{v.ID_Venta}</td>
                  <td className="p-2">{v.Producto}</td>
                  <td className="p-2">{v.Territorio}</td>
                  <td className="p-2 text-right">${v.Ventas.toLocaleString()}</td>
                  <td className="p-2 text-right">{v.Cantidad}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Video Tutorial */}
      <Card title="Video Tutorial" icon={<PlayCircle size={20} />} subtitle="Laboratorio DAX guiado">
        <VideoTutorial 
          title="Curso Básico de Power BI (Reporte completo)"
          duration="1:45:30"
          youtubeId="gLxp8NRmdZ0"
          description="DAX avanzado, contexto de filtro, contexto de row y funciones CALCULATE, FILTER, ALL."
        />
      </Card>

      {/* Modal de Completación */}
      {showCompletionModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md text-center">
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">¡Laboratorio Completado!</h2>
            <p className="text-gray-600 mb-6">
              Has completado todas las 8 estaciones del Laboratorio DAX. 
              Ahora domina las funciones esenciales según la guía del SENA.
            </p>
            <button
              onClick={() => setShowCompletionModal(false)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Continuar Aprendiendo
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default M3B_LaboratorioDAX
