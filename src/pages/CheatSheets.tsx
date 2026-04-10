import { useState } from 'react'
import { Card } from '../components/ui/Card'
import { cheatSheets, exportCheatSheetToText, CheatSheet } from '../data/cheatSheets'
import { Download, FileText, ChevronRight, ChevronDown, BookOpen, Printer, Copy, CheckCircle } from 'lucide-react'

const CheatSheets = () => {
  const [selectedSheet, setSelectedSheet] = useState<CheatSheet | null>(null)
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set())
  const [copied, setCopied] = useState(false)

  const toggleSection = (sectionTitle: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(sectionTitle)) {
      newExpanded.delete(sectionTitle)
    } else {
      newExpanded.add(sectionTitle)
    }
    setExpandedSections(newExpanded)
  }

  const downloadAsText = (sheet: CheatSheet) => {
    const content = exportCheatSheetToText(sheet)
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `cheatsheet-${sheet.id}.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const copyToClipboard = (sheet: CheatSheet) => {
    const content = exportCheatSheetToText(sheet)
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const printSheet = () => {
    window.print()
  }

  // Vista de lista de cheat sheets
  if (!selectedSheet) {
    return (
      <div className="p-8 space-y-8 pb-16">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8">
          <div className="flex items-center gap-4 mb-4">
            <BookOpen className="w-10 h-10" />
            <h1 className="text-4xl font-bold">Guías de Referencia Rápida</h1>
          </div>
          <p className="text-lg opacity-90">
            Cheat sheets descargables para tener a mano mientras practicas en Power BI. 
            Incluye funciones DAX, Power Query M, modelado y atajos de teclado.
          </p>
        </div>

        {/* Grid de Cheat Sheets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cheatSheets.map((sheet) => (
            <div
              key={sheet.id}
              onClick={() => setSelectedSheet(sheet)}
              className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden border-2 ${
                sheet.color === 'blue' ? 'border-blue-200 hover:border-blue-400' :
                sheet.color === 'purple' ? 'border-purple-200 hover:border-purple-400' :
                sheet.color === 'green' ? 'border-green-200 hover:border-green-400' :
                sheet.color === 'orange' ? 'border-orange-200 hover:border-orange-400' :
                sheet.color === 'red' ? 'border-red-200 hover:border-red-400' :
                'border-gray-200 hover:border-gray-400'
              }`}
            >
              <div className={`h-2 ${
                sheet.color === 'blue' ? 'bg-blue-500' :
                sheet.color === 'purple' ? 'bg-purple-500' :
                sheet.color === 'green' ? 'bg-green-500' :
                sheet.color === 'orange' ? 'bg-orange-500' :
                sheet.color === 'red' ? 'bg-red-500' :
                'bg-gray-500'
              }`} />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{sheet.icon}</span>
                  <ChevronRight className="w-6 h-6 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{sheet.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{sheet.description}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FileText className="w-4 h-4" />
                  <span>{sheet.sections.reduce((acc, s) => acc + s.items.length, 0)} referencias</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instrucciones */}
        <Card title="💡 Cómo Usar las Guías" icon="📖">
          <div className="space-y-4 text-gray-700">
            <p>
              Las guías de referencia rápida son documentos diseñados para consultarse 
              mientras trabajas en Power BI. Cada una incluye:
            </p>
            <ul className="space-y-2 ml-6 list-disc">
              <li><strong>Sintaxis completa</strong> de funciones y fórmulas</li>
              <li><strong>Ejemplos prácticos</strong> aplicados a casos reales</li>
              <li><strong>Explicaciones breves</strong> pero completas</li>
            </ul>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-blue-800 text-sm">
                <strong>💡 Tip:</strong> Descarga todas las guías y tenlas abiertas en segundo plano 
                mientras completas los laboratorios y proyectos del curso.
              </p>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  // Vista detallada de un cheat sheet
  return (
    <div className="p-8 space-y-6 pb-16">
      {/* Header con acciones */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSelectedSheet(null)}
            className="text-gray-500 hover:text-gray-700"
          >
            ← Volver
          </button>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{selectedSheet.icon}</span>
            <h1 className="text-2xl font-bold text-gray-900">{selectedSheet.title}</h1>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => copyToClipboard(selectedSheet)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium"
          >
            {copied ? (
              <>
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-green-600">Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copiar
              </>
            )}
          </button>
          <button
            onClick={() => downloadAsText(selectedSheet)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 rounded-lg text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            Descargar
          </button>
          <button
            onClick={printSheet}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium"
          >
            <Printer className="w-4 h-4" />
            Imprimir
          </button>
        </div>
      </div>

      <p className="text-gray-600">{selectedSheet.description}</p>

      {/* Contenido de secciones */}
      <div className="space-y-4">
        {selectedSheet.sections.map((section, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <button
              onClick={() => toggleSection(section.title)}
              className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition"
            >
              <h3 className="font-bold text-gray-900">{section.title}</h3>
              {expandedSections.has(section.title) ? (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronRight className="w-5 h-5 text-gray-500" />
              )}
            </button>
            
            {expandedSections.has(section.title) && (
              <div className="p-4">
                <div className="space-y-4">
                  {section.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="border-l-4 border-gray-300 pl-4 py-2">
                      <h4 className="font-semibold text-gray-900 mb-1">{item.name}</h4>
                      <code className="block bg-gray-100 px-3 py-2 rounded text-sm text-gray-800 mb-2 font-mono">
                        {item.syntax}
                      </code>
                      <p className="text-sm text-gray-600">{item.description}</p>
                      {item.example && (
                        <p className="text-sm text-indigo-600 mt-1">
                          <strong>Ej:</strong> {item.example}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center pt-6 border-t">
        <button
          onClick={() => setSelectedSheet(null)}
          className="text-gray-600 hover:text-gray-900"
        >
          ← Ver todas las guías
        </button>
        <div className="text-sm text-gray-500">
          NovaTech Power BI Learning Platform
        </div>
      </div>
    </div>
  )
}

export default CheatSheets
