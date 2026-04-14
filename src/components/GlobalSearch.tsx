import { useState, useEffect, useMemo } from 'react'
import { Search, X, BookOpen, Database, FileText, FlaskConical, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useDebounce } from '../hooks/useDebounce'

// Tipos de contenido indexado
interface SearchResult {
  id: string
  title: string
  description: string
  type: 'module' | 'lab' | 'dataset' | 'cheatsheet'
  path: string
  tags: string[]
  icon: React.ReactNode
}

// Índice de contenido
const contentIndex: SearchResult[] = [
  // Módulos
  { id: 'm0', title: 'M0: Preparación', description: 'Configuración del entorno y conceptos básicos', type: 'module', path: '/modulo/0', tags: ['preparación', 'configuración', 'inicio'], icon: <BookOpen size={16} /> },
  { id: 'm1', title: 'M1: Fundamentos BI', description: 'Conceptos de Business Intelligence', type: 'module', path: '/modulo/1', tags: ['fundamentos', 'bi', 'conceptos'], icon: <BookOpen size={16} /> },
  { id: 'm2', title: 'M2: Power Query', description: 'Transformación y limpieza de datos', type: 'module', path: '/modulo/2', tags: ['power query', 'etl', 'transformación', 'm'], icon: <BookOpen size={16} /> },
  { id: 'm3', title: 'M3: DAX Esencial', description: 'Fórmulas y cálculos con DAX', type: 'module', path: '/modulo/3', tags: ['dax', 'fórmulas', 'cálculos', 'medidas'], icon: <BookOpen size={16} /> },
  { id: 'm4', title: 'M4: Visualizaciones Básicas', description: 'Gráficos y tablas fundamentales', type: 'module', path: '/modulo/4', tags: ['gráficos', 'tablas', 'visualizaciones'], icon: <BookOpen size={16} /> },
  { id: 'm5', title: 'M5: Interactividad', description: 'Filtros, segmentaciones y bookmarks', type: 'module', path: '/modulo/5', tags: ['filtros', 'segmentaciones', 'drillthrough'], icon: <BookOpen size={16} /> },
  { id: 'm6', title: 'M6: Diseño Profesional', description: 'Mejores prácticas de UX/UI', type: 'module', path: '/modulo/6', tags: ['diseño', 'ux', 'ui', 'temas'], icon: <BookOpen size={16} /> },
  { id: 'm7', title: 'M7: Análisis Avanzado', description: 'Análisis temporal y escenarios', type: 'module', path: '/modulo/7', tags: ['análisis', 'temporal', 'what if', 'dax avanzado'], icon: <BookOpen size={16} /> },
  { id: 'm8', title: 'M8: Publicación', description: 'Power BI Service y compartir', type: 'module', path: '/modulo/8', tags: ['publicación', 'service', 'compartir', 'cloud'], icon: <BookOpen size={16} /> },
  { id: 'm9', title: 'M9: Service Avanzado', description: 'Refrescos, gateways y seguridad', type: 'module', path: '/modulo/9', tags: ['gateways', 'refrescos', 'seguridad rls'], icon: <BookOpen size={16} /> },
  { id: 'm10', title: 'M10: Fabric & AI', description: 'Microsoft Fabric y Copilot', type: 'module', path: '/modulo/10', tags: ['fabric', 'copilot', 'ai', 'oneLake'], icon: <BookOpen size={16} /> },
  
  // Laboratorios
  { id: 'lab1', title: 'Lab 1: ETL Complejo', description: 'Transformaciones avanzadas con Power Query', type: 'lab', path: '/laboratorio/etl', tags: ['etl', 'power query', 'transformaciones'], icon: <FlaskConical size={16} /> },
  { id: 'lab2', title: 'Lab 2: DAX Challenge', description: 'Desafíos de fórmulas DAX avanzadas', type: 'lab', path: '/laboratorio/dax', tags: ['dax', 'challenge', 'fórmulas'], icon: <FlaskConical size={16} /> },
  { id: 'lab3', title: 'Lab 3: Storytelling', description: 'Narrativa de datos efectiva', type: 'lab', path: '/laboratorio/storytelling', tags: ['storytelling', 'narrativa', 'presentación'], icon: <FlaskConical size={16} /> },
  { id: 'lab4', title: 'Lab 4: RRHH Analytics', description: 'Análisis de recursos humanos', type: 'lab', path: '/laboratorio/rrhh', tags: ['rrhh', 'recursos humanos', 'nómina', 'rotación'], icon: <FlaskConical size={16} /> },
  { id: 'lab5', title: 'Lab 5: Supply Chain', description: 'Análisis de inventario y logística', type: 'lab', path: '/laboratorio/logistica', tags: ['supply chain', 'inventario', 'logística', 'abc'], icon: <FlaskConical size={16} /> },
  { id: 'lab6', title: 'Lab 6: Marketing ROI', description: 'Análisis de campañas y ROI', type: 'lab', path: '/laboratorio/marketing', tags: ['marketing', 'roi', 'campañas', 'funnel'], icon: <FlaskConical size={16} /> },
  
  // Datasets
  { id: 'ds1', title: 'Dataset: Ventas Colombia', description: 'Datos de ventas retail colombiano', type: 'dataset', path: '/datasets', tags: ['ventas', 'colombia', 'retail', 'dataset'], icon: <Database size={16} /> },
  { id: 'ds2', title: 'Dataset: RRHH Empleados', description: 'Base de datos de empleados', type: 'dataset', path: '/datasets', tags: ['rrhh', 'empleados', 'nómina', 'dataset'], icon: <Database size={16} /> },
  { id: 'ds3', title: 'Dataset: Logística Inventario', description: 'Datos de inventario y stock', type: 'dataset', path: '/datasets', tags: ['inventario', 'logística', 'stock', 'dataset'], icon: <Database size={16} /> },
  { id: 'ds4', title: 'Dataset: Marketing Campañas', description: 'Resultados de campañas marketing', type: 'dataset', path: '/datasets', tags: ['marketing', 'campañas', 'roi', 'dataset'], icon: <Database size={16} /> },
  
  // Cheat Sheets
  { id: 'cs1', title: 'Cheat Sheet: DAX Básico', description: 'Fórmulas DAX fundamentales', type: 'cheatsheet', path: '/cheat-sheets', tags: ['dax', 'cheat sheet', 'fórmulas'], icon: <FileText size={16} /> },
  { id: 'cs2', title: 'Cheat Sheet: Power Query M', description: 'Sintaxis M para transformaciones', type: 'cheatsheet', path: '/cheat-sheets', tags: ['power query', 'm', 'cheat sheet'], icon: <FileText size={16} /> },
  { id: 'cs3', title: 'Cheat Sheet: Visualizaciones', description: 'Guía de gráficos y cuándo usarlos', type: 'cheatsheet', path: '/cheat-sheets', tags: ['visualizaciones', 'gráficos', 'cheat sheet'], icon: <FileText size={16} /> },
  { id: 'cs4', title: 'Cheat Sheet: DAX Avanzado', description: 'Patrones DAX complejos', type: 'cheatsheet', path: '/cheat-sheets', tags: ['dax', 'avanzado', 'patterns', 'cheat sheet'], icon: <FileText size={16} /> },
  { id: 'cs5', title: 'Cheat Sheet: Modelado', description: 'Mejores prácticas de modelado', type: 'cheatsheet', path: '/cheat-sheets', tags: ['modelado', 'relaciones', 'star schema'], icon: <FileText size={16} /> },
]

const typeColors = {
  module: 'bg-blue-100 text-blue-600 border-blue-200',
  lab: 'bg-amber-100 text-amber-600 border-amber-200',
  dataset: 'bg-green-100 text-green-600 border-green-200',
  cheatsheet: 'bg-purple-100 text-purple-600 border-purple-200'
}

const typeLabels = {
  module: 'Módulo',
  lab: 'Laboratorio',
  dataset: 'Dataset',
  cheatsheet: 'Cheat Sheet'
}

export function GlobalSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 300)
  const navigate = useNavigate()

  // Abrir con Cmd/Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const results = useMemo(() => {
    if (!debouncedQuery.trim()) return []

    const searchTerms = debouncedQuery.toLowerCase().split(' ')

    return contentIndex.filter(item => {
      const searchableText = `${item.title} ${item.description} ${item.tags.join(' ')}`.toLowerCase()
      return searchTerms.every(term => searchableText.includes(term))
    }).slice(0, 10)
  }, [debouncedQuery])

  const handleSelect = (result: SearchResult) => {
    navigate(result.path)
    setIsOpen(false)
    setQuery('')
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-500 hover:border-gray-300 transition-colors"
      >
        <Search size={16} />
        <span>Buscar...</span>
        <kbd className="hidden sm:inline-block px-2 py-0.5 bg-gray-100 rounded text-xs font-mono text-gray-400">
          ⌘K
        </kbd>
      </button>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Search Input */}
        <div className="border-b border-gray-100 p-4 flex items-center gap-3">
          <Search size={20} className="text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar módulos, labs, datasets, cheat sheets..."
            className="flex-1 text-lg outline-none placeholder:text-gray-400"
            autoFocus
          />
          <kbd className="px-2 py-1 bg-gray-100 rounded text-xs font-mono text-gray-400">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-auto">
          {query.trim() === '' ? (
            <div className="p-8 text-center text-gray-500">
              <Search size={48} className="mx-auto mb-4 text-gray-300" />
              <p className="font-medium">Empieza a escribir para buscar</p>
              <p className="text-sm text-gray-400 mt-1">
                Módulos, laboratorios, datasets, cheat sheets...
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <p className="font-medium">No se encontraron resultados</p>
              <p className="text-sm text-gray-400 mt-1">
                Intenta con otros términos
              </p>
            </div>
          ) : (
            <div className="p-2">
              {results.map((result, index) => (
                <button
                  key={result.id}
                  onClick={() => handleSelect(result)}
                  className="w-full p-3 rounded-xl hover:bg-gray-50 transition-colors text-left group"
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg border ${typeColors[result.type]}`}>
                      {result.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-gray-900 truncate group-hover:text-amber-600 transition-colors">
                          {result.title}
                        </h4>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${typeColors[result.type]}`}>
                          {typeLabels[result.type]}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 line-clamp-2">
                        {result.description}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {result.tags.slice(0, 3).map((tag, i) => (
                          <span 
                            key={i}
                            className="text-[10px] px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-gray-300 group-hover:text-gray-500 mt-1" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 p-3 bg-gray-50 flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white rounded border">↑↓</kbd>
              Navegar
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white rounded border">↵</kbd>
              Seleccionar
            </span>
          </div>
          <span>{results.length} resultados</span>
        </div>
      </div>
    </div>
  )
}
