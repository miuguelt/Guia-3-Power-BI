import { useState, Suspense, lazy } from 'react'
import { evaluateDAX, getDAXExamples } from '../../lib/daxEngine'
import { daxFormulasByCategory, DAXFormula } from '../../data/daxFormulas'
import { Copy, Play, AlertCircle, CheckCircle, ChevronDown, ChevronRight, Loader } from 'lucide-react'

// Lazy load Monaco Editor to reduce initial bundle size (~150KB saved)
const Editor = lazy(() => import('@monaco-editor/react'))

// Loader component for editor
const EditorLoader = () => (
  <div className="h-[300px] flex items-center justify-center bg-gray-50 border border-gray-200 rounded-lg">
    <div className="flex flex-col items-center gap-3 text-gray-500">
      <Loader className="animate-spin" size={24} />
      <span className="text-sm">Cargando editor...</span>
    </div>
  </div>
)

interface DAXEditorProps {
  defaultFormula?: string
  title?: string
}

export const DAXEditor: React.FC<DAXEditorProps> = ({
  defaultFormula = 'Total Ventas Netas',
  title = 'Editor DAX — Prueba Medidas'
}) => {
  const [formula, setFormula] = useState(defaultFormula)
  const [result, setResult] = useState<any>(null)
  const [evaluationSteps, setEvaluationSteps] = useState<string[]>([])
  const [copied, setCopied] = useState(false)
  const [expandedCategory, setExpandedCategory] = useState<string | null>('Ventas')

  const handleEvaluate = () => {
    const evalResult = evaluateDAX(formula)
    setResult(evalResult)
    setEvaluationSteps(evalResult.steps || [])
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(formula)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleLoadExample = (example: string) => {
    setFormula(example)
    setResult(null)
  }

  const formulasByCategory = daxFormulasByCategory()
  const categories = Object.keys(formulasByCategory).sort()

  return (
    <div className="space-y-4">
      {/* Encabezado */}
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">{title}</h3>
        <p className="text-sm text-blue-800">
          Prueba cualquiera de las 35 medidas DAX contra los datos de NovaTech. Selecciona desde el catálogo o escribe directamente.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Editor (izquierda, 2 columnas) */}
        <div className="lg:col-span-2 space-y-4">
          {/* Editor with Lazy Loading */}
          <div className="border border-gray-300 rounded-lg overflow-hidden">
            <Suspense fallback={<EditorLoader />}>
              <Editor
                height="300px"
                defaultLanguage="dax"
                defaultValue={formula}
                value={formula}
                onChange={(value) => setFormula(value || '')}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  wordWrap: 'on',
                  automaticLayout: true,
                }}
                theme="light"
                loading={<EditorLoader />}
              />
            </Suspense>
          </div>

          {/* Botones */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={handleEvaluate}
              className="flex items-center gap-2 btn-primary"
            >
              <Play size={16} />
              Evaluar
            </button>
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 btn-secondary"
            >
              <Copy size={16} />
              {copied ? 'Copiado!' : 'Copiar'}
            </button>
          </div>

          {/* Resultado */}
          {result && (
            <div className={`p-4 rounded-lg border-l-4 ${
              result.success
                ? 'bg-green-50 border-green-400'
                : 'bg-red-50 border-red-400'
            }`}>
              <div className="flex items-start gap-3">
                {result.success ? (
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                ) : (
                  <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                )}
                <div className="flex-1">
                  {result.success ? (
                    <>
                      <p className="font-semibold text-green-900 mb-1">✅ Resultado:</p>
                      <p className="text-2xl font-bold text-green-700 mb-2">
                        {typeof result.value === 'number' ? result.value.toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }) : result.value}
                      </p>
                      {evaluationSteps.length > 0 && (
                        <div className="mt-3 p-3 bg-white rounded border border-green-200">
                          <p className="text-xs font-semibold text-green-800 mb-2">📝 Pasos de evaluación:</p>
                          <ol className="list-decimal list-inside space-y-1">
                            {evaluationSteps.map((step, idx) => (
                              <li key={idx} className="text-xs text-green-700">{step}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-red-900 mb-1">❌ Error:</p>
                      <p className="text-sm text-red-800">{result.error}</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Catálogo de medidas (derecha, 1 columna) */}
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 max-h-96 overflow-y-auto">
          <h4 className="font-semibold text-gray-900 mb-3">Catálogo de Medidas</h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category}>
                <button
                  onClick={() =>
                    setExpandedCategory(
                      expandedCategory === category ? null : category
                    )
                  }
                  className="w-full flex items-center gap-2 p-2 text-left font-semibold text-gray-900 hover:bg-gray-200 rounded transition"
                >
                  {expandedCategory === category ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                  {category} ({formulasByCategory[category]?.length || 0})
                </button>

                {expandedCategory === category && (
                  <div className="pl-4 space-y-1 mt-1">
                    {formulasByCategory[category]?.map((formula: DAXFormula) => (
                      <button
                        key={formula.name}
                        onClick={() => handleLoadExample(formula.name)}
                        className="block w-full text-left text-xs p-1.5 bg-white hover:bg-blue-50 rounded border border-gray-200 hover:border-blue-300 transition group"
                      >
                        <p className="font-medium text-gray-900 group-hover:text-blue-900">
                          {formula.name}
                        </p>
                        <p className="text-gray-600 text-xs line-clamp-1">
                          {formula.description}
                        </p>
                        <span className="text-xs text-gray-500">
                          {formula.difficulty}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ejemplos rápidos */}
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
        <p className="text-xs font-semibold text-yellow-900 mb-2">⚡ Ejemplos Rápidos (Evaluables):</p>
        <div className="flex gap-2 flex-wrap">
          {getDAXExamples().map((ex) => (
            <button
              key={ex.name}
              onClick={() => handleLoadExample(ex.formula)}
              className="text-xs bg-white border border-yellow-300 hover:bg-yellow-100 px-3 py-1.5 rounded-lg transition"
              title={ex.description}
            >
              {ex.name}
            </button>
          ))}
        </div>
      </div>

      {/* Ayuda */}
      <div className="bg-blue-50 p-3 rounded text-xs text-blue-800 border-l-4 border-blue-400">
        <p className="font-semibold mb-1">💡 Funciones soportadas:</p>
        <p className="mb-2">SUM, SUMX, AVERAGE, COUNT, COUNTROWS, DIVIDE, CALCULATE, MAX, MIN</p>
        <p className="font-semibold mb-1">📝 Sintaxis:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Referencia columnas: <code>Ventas[Cantidad]</code></li>
          <li>Expresiones: <code>SUMX(Ventas, Ventas[Cantidad] * Ventas[Precio_Unitario])</code></li>
          <li>Los resultados se calculan contra los 50+ registros reales de NovaTech</li>
        </ul>
      </div>
    </div>
  )
}
