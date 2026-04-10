import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { cheatSheets } from '../data/cheatSheets'
import { Search, Copy, CheckCircle, Lightbulb, BookOpen, Calculator, Filter, TrendingUp, Database, AlertCircle } from 'lucide-react'

interface DAXFunction {
  name: string
  syntax: string
  description: string
  example: string
  category: 'Aggregation' | 'Filter' | 'Time' | 'Logical' | 'Text' | 'Math' | 'Relationship'
  difficulty: 'Basic' | 'Intermediate' | 'Advanced'
  commonUses: string[]
  commonErrors: string[]
  relatedFunctions: string[]
}

const daxFunctions: DAXFunction[] = [
  {
    name: 'SUM',
    syntax: 'SUM(<column>)',
    description: 'Suma todos los números de una columna. Es la función de agregación más básica.',
    example: 'Total Ventas = SUM(Ventas[Monto])',
    category: 'Aggregation',
    difficulty: 'Basic',
    commonUses: ['Calcular totales de ventas', 'Sumar cantidades', 'Agregar valores numéricos'],
    commonErrors: ['Usar en columnas de texto', 'Olvidar que ignora valores en blanco'],
    relatedFunctions: ['SUMX', 'AVERAGE', 'COUNT']
  },
  {
    name: 'SUMX',
    syntax: 'SUMX(<table>, <expression>)',
    description: 'Itera fila por fila evaluando una expresión y suma los resultados. Permite cálculos antes de sumar.',
    example: 'Ventas con IVA = SUMX(Ventas, Ventas[Monto] * 1.19)',
    category: 'Aggregation',
    difficulty: 'Intermediate',
    commonUses: ['Cálculos con multiplicación antes de sumar', 'Ventas = Cantidad × Precio', 'Aplicar porcentajes dinámicos'],
    commonErrors: ['Confundir con SUM simple', 'No entender el contexto de iteración', 'Problemas de rendimiento en tablas grandes'],
    relatedFunctions: ['SUM', 'AVERAGEX', 'MAXX', 'MINX']
  },
  {
    name: 'CALCULATE',
    syntax: 'CALCULATE(<expression>, <filter1>, <filter2>, ...)',
    description: 'La función más poderosa de DAX. Evalúa una expresión en un contexto modificado por filtros.',
    example: 'Ventas 2023 = CALCULATE(SUM(Ventas[Monto]), YEAR(Ventas[Fecha]) = 2023)',
    category: 'Filter',
    difficulty: 'Advanced',
    commonUses: ['Modificar contexto de filtros', 'Calcular comparaciones (YoY)', 'Filtros complejos', 'Sobrescribir slicers'],
    commonErrors: ['No entender el orden de evaluación', 'Confusión con contexto de fila vs filtro', 'Uso excesivo que afecta rendimiento'],
    relatedFunctions: ['CALCULATETABLE', 'FILTER', 'ALL', 'REMOVEFILTERS']
  },
  {
    name: 'FILTER',
    syntax: 'FILTER(<table>, <filter>)',
    description: 'Retorna una tabla filtrada según una condición. No modifica el contexto, solo retorna datos.',
    example: 'Ventas Altas = CALCULATE(SUM(Ventas[Monto]), FILTER(Ventas, Ventas[Monto] > 1000))',
    category: 'Filter',
    difficulty: 'Intermediate',
    commonUses: ['Filtrar tablas para cálculos', 'Condiciones complejas en CALCULATE', 'Crear tablas calculadas'],
    commonErrors: ['Usar fuera de CALCULATE sin necesidad', 'No entender que retorna tabla, no valor'],
    relatedFunctions: ['CALCULATE', 'ALL', 'VALUES']
  },
  {
    name: 'IF',
    syntax: 'IF(<logical_test>, <value_if_true>, <value_if_false>)',
    description: 'Verifica una condición y retorna un valor según el resultado.',
    example: 'Estado Venta = IF(Ventas[Monto] > 1000, "Alta", "Normal")',
    category: 'Logical',
    difficulty: 'Basic',
    commonUses: ['Clasificar datos', 'Asignar categorías', 'Manejar valores nulos'],
    commonErrors: ['Anidamiento excesivo (mejor usar SWITCH)', 'No manejar casos nulos'],
    relatedFunctions: ['SWITCH', 'AND', 'OR', 'NOT']
  },
  {
    name: 'SWITCH',
    syntax: 'SWITCH(<expression>, <value1>, <result1>, <value2>, <result2>, ..., [<default>])',
    description: 'Evalúa una expresión contra múltiples valores y retorna el resultado correspondiente.',
    example: 'Rango = SWITCH(TRUE(), Ventas[Monto] < 500, "Bajo", Ventas[Monto] < 1000, "Medio", "Alto")',
    category: 'Logical',
    difficulty: 'Intermediate',
    commonUses: ['Reemplazar IFs anidados', 'Clasificación multinivel', 'Segmentación de datos'],
    commonErrors: ['No usar TRUE() para rangos', 'Olvidar el valor default'],
    relatedFunctions: ['IF', 'TRUE', 'FALSE']
  },
  {
    name: 'TOTALYTD',
    syntax: 'TOTALYTD(<expression>, <dates>[, <filter>])',
    description: 'Calcula el acumulado año a fecha (Year to Date) de una expresión.',
    example: 'Ventas YTD = TOTALYTD(SUM(Ventas[Monto]), Calendario[Fecha])',
    category: 'Time',
    difficulty: 'Intermediate',
    commonUses: ['Acumulados anuales', 'KPIs de avance vs meta anual', 'Reportes YTD'],
    commonErrors: ['No usar tabla de calendario', 'Olvidar configurar relación de fechas'],
    relatedFunctions: ['DATESYTD', 'SAMEPERIODLASTYEAR', 'PARALLELPERIOD']
  },
  {
    name: 'SAMEPERIODLASTYEAR',
    syntax: 'SAMEPERIODLASTYEAR(<dates>)',
    description: 'Retorna el mismo período del año anterior para hacer comparaciones.',
    example: 'Ventas Año Anterior = CALCULATE(SUM(Ventas[Monto]), SAMEPERIODLASTYEAR(Calendario[Fecha]))',
    category: 'Time',
    difficulty: 'Intermediate',
    commonUses: ['Comparativas YoY (Year over Year)', 'Análisis de crecimiento', 'Varianzas interanuales'],
    commonErrors: ['No tener datos del año anterior completo', 'Problemas con febrero bisiesto'],
    relatedFunctions: ['DATEADD', 'PARALLELPERIOD', 'PREVIOUSYEAR']
  },
  {
    name: 'VAR',
    syntax: 'VAR <name> = <expression> RETURN <expression>',
    description: 'Declara variables para almacenar resultados intermedios y mejorar legibilidad.',
    example: 'Margen % = VAR VentasTotales = SUM(Ventas[Monto]) VAR CostoTotal = SUM(Ventas[Costo]) RETURN DIVIDE(VentasTotales - CostoTotal, VentasTotales, 0)',
    category: 'Math',
    difficulty: 'Advanced',
    commonUses: ['Medidas complejas legibles', 'Evitar cálculos repetidos', 'Depuración paso a paso'],
    commonErrors: ['Las variables son constantes, no recalculan por contexto', 'Scope limitado a la medida'],
    relatedFunctions: ['RETURN']
  },
  {
    name: 'DIVIDE',
    syntax: 'DIVIDE(<numerator>, <denominator>[, <alternative_result>])',
    description: 'División segura que maneja automáticamente la división por cero.',
    example: 'Margen % = DIVIDE([Ventas] - [Costos], [Ventas], 0)',
    category: 'Math',
    difficulty: 'Basic',
    commonUses: ['Calcular porcentajes', 'Ratios y margenes', 'Evitar errores #DIV/0!'],
    commonErrors: ['Olvidar resultado alternativo', 'Confundir orden de parámetros'],
    relatedFunctions: ['/ (operador)']
  },
  {
    name: 'RELATED',
    syntax: 'RELATED(<column>)',
    description: 'Trae valores de una tabla relacionada (siguiendo relaciones many-to-one).',
    example: 'Categoría Producto = RELATED(Productos[Categoría])',
    category: 'Relationship',
    difficulty: 'Intermediate',
    commonUses: ['Columnas calculadas con datos de dimensiones', 'Traer atributos relacionados', 'Desnormalizar para análisis'],
    commonErrors: ['Usar en medidas (usar RELATEDTABLE)', 'No hay relación activa', 'Dirección incorrecta de relación'],
    relatedFunctions: ['RELATEDTABLE', 'LOOKUPVALUE']
  },
  {
    name: 'COUNTROWS',
    syntax: 'COUNTROWS(<table>)',
    description: 'Cuenta el número de filas en una tabla.',
    example: 'Total Órdenes = COUNTROWS(Ventas)',
    category: 'Aggregation',
    difficulty: 'Basic',
    commonUses: ['Contar transacciones', 'Contar registros únicos con filtros', 'Frecuencia de eventos'],
    commonErrors: ['Confundir con DISTINCTCOUNT', 'No considerar contexto de filtros'],
    relatedFunctions: ['COUNT', 'DISTINCTCOUNT', 'COUNTA']
  },
  {
    name: 'DISTINCTCOUNT',
    syntax: 'DISTINCTCOUNT(<column>)',
    description: 'Cuenta valores únicos/distintos en una columna.',
    example: 'Clientes Únicos = DISTINCTCOUNT(Ventas[ClienteID])',
    category: 'Aggregation',
    difficulty: 'Basic',
    commonUses: ['Contar clientes únicos', 'Productos distintos vendidos', 'Valores únicos de cualquier dimensión'],
    commonErrors: ['Puede ser lento en columnas con muchos valores únicos', 'Null cuenta como valor'],
    relatedFunctions: ['COUNTROWS', 'VALUES', 'DISTINCT']
  },
  {
    name: 'ALL',
    syntax: 'ALL([<table> or <column>[, <column>[, …]]])',
    description: 'Elimina filtros del contexto, retornando todos los valores.',
    example: '% del Total = DIVIDE(SUM(Ventas[Monto]), CALCULATE(SUM(Ventas[Monto]), ALL(Ventas)))',
    category: 'Filter',
    difficulty: 'Advanced',
    commonUses: ['Calcular porcentajes del total', 'Comparar contra totales globales', 'Ignorar slicers específicos'],
    commonErrors: ['Elimina más filtros de los necesarios', 'No entender el impacto en el contexto'],
    relatedFunctions: ['ALLEXCEPT', 'ALLSELECTED', 'REMOVEFILTERS']
  },
  {
    name: 'RANKX',
    syntax: 'RANKX(<table>, <expression>[, <value>[, <order>[, <ties>]]])',
    description: 'Asigna un ranking a cada fila según una expresión.',
    example: 'Ranking Ventas = RANKX(ALL(Productos[Nombre]), CALCULATE(SUM(Ventas[Monto])))',
    category: 'Aggregation',
    difficulty: 'Advanced',
    commonUses: ['Top N productos', 'Ranking de vendedores', 'Clasificación por desempeño'],
    commonErrors: ['Problemas de contexto sin ALL/ALLSELECTED', 'Manejo de empates'],
    relatedFunctions: ['TOPN', 'COUNTROWS']
  }
]

const DAXAssistant = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All')
  const [selectedFunction, setSelectedFunction] = useState<DAXFunction | null>(null)
  const [copiedSyntax, setCopiedSyntax] = useState(false)

  const categories = ['All', 'Aggregation', 'Filter', 'Time', 'Logical', 'Text', 'Math', 'Relationship']
  const difficulties = ['All', 'Basic', 'Intermediate', 'Advanced']

  const filteredFunctions = daxFunctions.filter(fn => {
    const matchesSearch = fn.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         fn.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || fn.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'All' || fn.difficulty === selectedDifficulty
    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedSyntax(true)
    setTimeout(() => setCopiedSyntax(false), 2000)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Aggregation': return <Calculator className="w-4 h-4" />
      case 'Filter': return <Filter className="w-4 h-4" />
      case 'Time': return <TrendingUp className="w-4 h-4" />
      case 'Logical': return <Lightbulb className="w-4 h-4" />
      case 'Relationship': return <Database className="w-4 h-4" />
      default: return <BookOpen className="w-4 h-4" />
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Basic': return 'bg-green-100 text-green-800'
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800'
      case 'Advanced': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="p-8 space-y-6 pb-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-8">
        <div className="flex items-center gap-4 mb-4">
          <Calculator className="w-10 h-10" />
          <h1 className="text-4xl font-bold">Asistente de Fórmulas DAX</h1>
        </div>
        <p className="text-lg opacity-90">
          Explora las funciones DAX más importantes con ejemplos prácticos, casos de uso comunes 
          y soluciones a errores frecuentes. Tu guía interactiva para dominar DAX.
        </p>
      </div>

      {/* Filtros y Búsqueda */}
      <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar función DAX (ej: CALCULATE, SUMX, TOTALYTD...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">Categoría:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'Todas' : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">Dificultad:</span>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            >
              {difficulties.map(diff => (
                <option key={diff} value={diff}>
                  {diff === 'All' ? 'Todas' : diff === 'Basic' ? 'Básico' : diff === 'Intermediate' ? 'Intermedio' : 'Avanzado'}
                </option>
              ))}
            </select>
          </div>

          <div className="text-sm text-gray-500 self-center">
            {filteredFunctions.length} función{filteredFunctions.length !== 1 ? 'es' : ''} encontrada{filteredFunctions.length !== 1 ? 's' : ''}
          </div>
        </div>
      </div>

      {/* Lista de Funciones o Detalle */}
      {!selectedFunction ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredFunctions.map(fn => (
            <div
              key={fn.name}
              onClick={() => setSelectedFunction(fn)}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer p-6 border border-gray-100"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(fn.category)}
                  <span className="font-mono text-lg font-bold text-blue-700">{fn.name}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(fn.difficulty)}`}>
                  {fn.difficulty === 'Basic' ? 'Básico' : fn.difficulty === 'Intermediate' ? 'Intermedio' : 'Avanzado'}
                </span>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2 mb-3">{fn.description}</p>
              <div className="text-xs text-gray-400 font-mono bg-gray-50 p-2 rounded">
                {fn.syntax}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Botón volver */}
          <button
            onClick={() => setSelectedFunction(null)}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Volver a todas las funciones
          </button>

          {/* Header de función */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  {getCategoryIcon(selectedFunction.category)}
                  <h2 className="text-4xl font-bold text-blue-700 font-mono">{selectedFunction.name}</h2>
                </div>
                <span className={`inline-block text-sm px-3 py-1 rounded-full font-medium ${getDifficultyColor(selectedFunction.difficulty)}`}>
                  {selectedFunction.difficulty === 'Basic' ? 'Nivel Básico' : selectedFunction.difficulty === 'Intermediate' ? 'Nivel Intermedio' : 'Nivel Avanzado'}
                </span>
              </div>
            </div>

            {/* Sintaxis */}
            <div className="bg-gray-900 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-sm">Sintaxis</span>
                <button
                  onClick={() => copyToClipboard(selectedFunction.syntax)}
                  className="text-gray-400 hover:text-white flex items-center gap-1 text-sm"
                >
                  {copiedSyntax ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copiar
                    </>
                  )}
                </button>
              </div>
              <code className="text-green-400 font-mono text-lg">{selectedFunction.syntax}</code>
            </div>

            {/* Descripción */}
            <p className="text-lg text-gray-700 mb-6">{selectedFunction.description}</p>

            {/* Ejemplo */}
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-blue-900 mb-2">Ejemplo Práctico</h4>
              <code className="text-blue-800 font-mono block">{selectedFunction.example}</code>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Usos comunes */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500" />
                  Usos Comunes
                </h4>
                <ul className="space-y-2">
                  {selectedFunction.commonUses.map((use, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">✓</span>
                      {use}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Errores comunes */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-500" />
                  Errores Frecuentes a Evitar
                </h4>
                <ul className="space-y-2">
                  {selectedFunction.commonErrors.map((error, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-red-500 mt-0.5">⚠</span>
                      {error}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Funciones relacionadas */}
            <div className="mt-6 pt-6 border-t">
              <h4 className="font-semibold text-gray-900 mb-3">Funciones Relacionadas</h4>
              <div className="flex flex-wrap gap-2">
                {selectedFunction.relatedFunctions.map(rel => (
                  <button
                    key={rel}
                    onClick={() => {
                      const related = daxFunctions.find(f => f.name === rel)
                      if (related) setSelectedFunction(related)
                    }}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm font-medium transition"
                  >
                    {rel}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Tips */}
      {!selectedFunction && (
        <Card title="💡 Tips para Aprender DAX" icon={<Lightbulb className="w-5 h-5" />}>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Para Principiantes</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Comienza con SUM, COUNTROWS, y AVERAGE</li>
                <li>• Entiende la diferencia entre columnas y medidas</li>
                <li>• Practica el concepto de contexto de fila vs filtro</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-900 mb-2">Para Avanzar</h4>
              <ul className="text-sm text-purple-800 space-y-1">
                <li>• Domina CALCULATE - es la función más poderosa</li>
                <li>• Aprende las funciones de inteligencia de tiempo</li>
                <li>• Usa VAR para hacer medidas más legibles</li>
              </ul>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

export default DAXAssistant
