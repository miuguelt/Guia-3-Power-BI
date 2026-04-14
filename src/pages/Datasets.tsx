import { useState, useCallback } from 'react'
import { Card } from '../components/ui/Card'
import { VideoTutorial } from '../components/ui/VideoTutorial'
import { useToast } from '../components/ui/Toast'
import { additionalDatasets, generateDatasetCSV, exportDatasetSchema, Dataset, getDatasetsByCategory } from '../data/datasetsAdicionales'
import { exportDatasetToExcel } from '../lib/excelExport'
import { Download, Database, FileText, ChevronRight, Table, BarChart3, Target, Eye, ChevronDown, ChevronUp, Copy, CheckCircle, PlayCircle, FileSpreadsheet } from 'lucide-react'

const Datasets = () => {
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null)
  const [expandedField, setExpandedField] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'overview' | 'sample' | 'schema'>('overview')
  const [copied, setCopied] = useState(false)
  const { addToast } = useToast()

  const groupedDatasets = getDatasetsByCategory()

  const downloadCSV = useCallback((dataset: Dataset) => {
    const csv = generateDatasetCSV(dataset)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${dataset.id}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    
    addToast({
      type: 'success',
      message: `Descargado: ${dataset.name}`,
      duration: 3000
    })
  }, [addToast])

  const downloadSchema = useCallback((dataset: Dataset) => {
    const schema = exportDatasetSchema(dataset)
    const blob = new Blob([schema], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${dataset.id}-schema.txt`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    
    addToast({
      type: 'success',
      message: `Schema descargado: ${dataset.name}`,
      duration: 3000
    })
  }, [addToast])

  const copySampleData = useCallback((dataset: Dataset) => {
    const csv = generateDatasetCSV(dataset)
    navigator.clipboard.writeText(csv)
    setCopied(true)
    addToast({
      type: 'success',
      message: 'Datos copiados al portapapeles',
      duration: 2000
    })
    setTimeout(() => setCopied(false), 2000)
  }, [addToast])

  const exportToExcel = useCallback((dataset: Dataset) => {
    exportDatasetToExcel(dataset, dataset.rowCount)
    addToast({
      type: 'success',
      message: `Exportado a Excel: ${dataset.name}`,
      duration: 3000
    })
  }, [addToast])

  // Vista de lista de datasets
  if (!selectedDataset) {
    return (
      <div className="p-8 space-y-8 pb-16">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl p-8">
          <div className="flex items-center gap-4 mb-4">
            <Database className="w-10 h-10" />
            <h1 className="text-4xl font-bold">Banco de Datos de Práctica</h1>
          </div>
          <p className="text-lg opacity-90">
            Descarga datasets reales para practicar en Power BI. Cada dataset incluye análisis sugeridos 
            y KPIs recomendados para construir dashboards completos.
          </p>
        </div>

        {/* Resumen por categoría */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {Object.entries(groupedDatasets).map(([category, datasets]) => (
            <div key={category} className="bg-white rounded-xl shadow-sm p-4 text-center">
              <div className="text-2xl mb-2">
                {category === 'Retail' ? '🛒' :
                 category === 'RRHH' ? '👥' :
                 category === 'Finanzas' ? '💰' :
                 category === 'Logística' ? '🚚' : '⚙️'}
              </div>
              <div className="text-lg font-bold text-gray-900">{category}</div>
              <div className="text-sm text-gray-500">{datasets.length} datasets</div>
              <div className="text-xs text-gray-400 mt-1">
                {datasets.reduce((acc, d) => acc + d.rowCount, 0).toLocaleString()} registros
              </div>
            </div>
          ))}
        </div>

        {/* Datasets por categoría */}
        {Object.entries(groupedDatasets).map(([category, datasets]) => (
          <div key={category}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              {category === 'Retail' ? '🛒' :
               category === 'RRHH' ? '👥' :
               category === 'Finanzas' ? '💰' :
               category === 'Logística' ? '🚚' : '⚙️'}
              {category}
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {datasets.map((dataset) => (
                <div
                  key={dataset.id}
                  onClick={() => setSelectedDataset(dataset)}
                  className={`bg-white rounded-xl shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden border-2 ${
                    dataset.color === 'blue' ? 'border-blue-200 hover:border-blue-400' :
                    dataset.color === 'green' ? 'border-green-200 hover:border-green-400' :
                    dataset.color === 'purple' ? 'border-purple-200 hover:border-purple-400' :
                    dataset.color === 'orange' ? 'border-orange-200 hover:border-orange-400' :
                    dataset.color === 'teal' ? 'border-teal-200 hover:border-teal-400' :
                    'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <div className={`h-2 ${
                    dataset.color === 'blue' ? 'bg-blue-500' :
                    dataset.color === 'green' ? 'bg-green-500' :
                    dataset.color === 'purple' ? 'bg-purple-500' :
                    dataset.color === 'orange' ? 'bg-orange-500' :
                    dataset.color === 'teal' ? 'bg-teal-500' :
                    'bg-gray-500'
                  }`} />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-4xl">{dataset.icon}</span>
                      <ChevronRight className="w-6 h-6 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{dataset.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{dataset.description}</p>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-gray-500">
                        <Table className="w-4 h-4" />
                        <span>{dataset.rowCount.toLocaleString()} filas</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <FileText className="w-4 h-4" />
                        <span>{dataset.fields.length} campos</span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {dataset.suggestedKPIs.slice(0, 3).map((kpi, idx) => (
                        <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {kpi}
                        </span>
                      ))}
                      {dataset.suggestedKPIs.length > 3 && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          +{dataset.suggestedKPIs.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Instrucciones */}
        <Card title="📖 Cómo Usar los Datasets" icon="💡">
          <div className="space-y-4 text-gray-700">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">1. Descarga el CSV</h4>
                <p className="text-sm">
                  Cada dataset se descarga en formato CSV listo para importar a Power BI. 
                  Los datos incluyen muestras representativas de la estructura completa.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">2. Importa a Power BI</h4>
                <p className="text-sm">
                  En Power BI Desktop: Inicio → Obtener datos → Texto/CSV → Selecciona el archivo.
                  Revisa y confirma los tipos de datos detectados.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">3. Sigue las Sugerencias</h4>
                <p className="text-sm">
                  Cada dataset incluye análisis sugeridos y KPIs recomendados. 
                  Úsalos como guía para construir tu dashboard.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">4. Practica y Experimenta</h4>
                <p className="text-sm">
                  Intenta crear todas las visualizaciones sugeridas, calcula los KPIs propuestos, 
                  y agrega tus propios análisis.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Video Tutorial */}
        <Card title="Video Tutorial" icon={<PlayCircle size={20} />} subtitle="Cómo trabajar con datasets">
          <VideoTutorial 
            title="Importar Datasets en Power BI"
            duration="20:15"
            youtubeId="NI1udeBvlww"
            description="Importación de datos desde múltiples fuentes: Excel, CSV, SQL, web y APIs."
          />
        </Card>
      </div>
    )
  }

  // Vista detallada de un dataset
  return (
    <div className="p-8 space-y-6 pb-16">
      {/* Header con acciones */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSelectedDataset(null)}
            className="text-gray-500 hover:text-gray-700"
          >
            ← Volver
          </button>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{selectedDataset.icon}</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{selectedDataset.name}</h1>
              <p className="text-sm text-gray-500">{selectedDataset.category} • {selectedDataset.rowCount.toLocaleString()} registros</p>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => copySampleData(selectedDataset)}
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
                Copiar CSV
              </>
            )}
          </button>
          <button
            onClick={() => downloadCSV(selectedDataset)}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-lg text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            Descargar CSV
          </button>
          <button
            onClick={() => exportToExcel(selectedDataset)}
            className="flex items-center gap-2 px-4 py-2 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg text-sm font-medium"
          >
            <FileSpreadsheet className="w-4 h-4" />
            Exportar Excel
          </button>
          <button
            onClick={() => downloadSchema(selectedDataset)}
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium"
          >
            <FileText className="w-4 h-4" />
            Descargar Schema
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
        {[
          { id: 'overview', label: 'Vista General', icon: Eye },
          { id: 'sample', label: 'Datos de Muestra', icon: Table },
          { id: 'schema', label: 'Esquema Completo', icon: FileText }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition ${
              activeTab === tab.id
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contenido según tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Descripción */}
          <Card title="📋 Descripción" icon="📝">
            <p className="text-gray-700">{selectedDataset.description}</p>
            <div className="mt-4 flex gap-4 text-sm">
              <div className="bg-gray-100 px-3 py-1 rounded">
                <strong>Categoría:</strong> {selectedDataset.category}
              </div>
              <div className="bg-gray-100 px-3 py-1 rounded">
                <strong>Campos:</strong> {selectedDataset.fields.length}
              </div>
              <div className="bg-gray-100 px-3 py-1 rounded">
                <strong>Filas:</strong> {selectedDataset.rowCount.toLocaleString()}
              </div>
            </div>
          </Card>

          {/* Análisis Sugeridos */}
          <Card title="📊 Análisis Sugeridos" icon={<BarChart3 className="w-5 h-5" />}>
            <div className="grid md:grid-cols-2 gap-3">
              {selectedDataset.suggestedAnalyses.map((analysis, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-blue-50 p-3 rounded-lg">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span className="text-sm text-blue-900">{analysis}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* KPIs Recomendados */}
          <Card title="🎯 KPIs Recomendados" icon={<Target className="w-5 h-5" />}>
            <div className="flex flex-wrap gap-2">
              {selectedDataset.suggestedKPIs.map((kpi, idx) => (
                <span key={idx} className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">
                  {kpi}
                </span>
              ))}
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'sample' && (
        <Card title="📋 Datos de Muestra (Primeras 5 filas)" icon={<Table className="w-5 h-5" />}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  {selectedDataset.fields.slice(0, 8).map(field => (
                    <th key={field.name} className="px-3 py-2 text-left font-semibold text-gray-700 border-b">
                      {field.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4].map(rowIdx => (
                  <tr key={rowIdx} className="border-b hover:bg-gray-50">
                    {selectedDataset.fields.slice(0, 8).map(field => {
                      const value = selectedDataset.sampleData[field.name]?.[rowIdx]
                      return (
                        <td key={field.name} className="px-3 py-2 text-gray-600">
                          {value === null || value === undefined ? (
                            <span className="text-gray-400 italic">null</span>
                          ) : (
                            String(value)
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Mostrando {Math.min(8, selectedDataset.fields.length)} de {selectedDataset.fields.length} columnas. 
            Descarga el CSV completo para ver todos los datos.
          </p>
        </Card>
      )}

      {activeTab === 'schema' && (
        <Card title="🔧 Esquema de Campos" icon={<FileText className="w-5 h-5" />}>
          <div className="space-y-2">
            {selectedDataset.fields.map((field, idx) => (
              <div
                key={field.name}
                className="border rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedField(expandedField === field.name ? null : field.name)}
                  className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-gray-400 font-mono text-sm">{idx + 1}</span>
                    <span className="font-semibold text-gray-900">{field.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      field.type === 'Número' ? 'bg-blue-100 text-blue-700' :
                      field.type === 'Texto' ? 'bg-green-100 text-green-700' :
                      field.type === 'Fecha' ? 'bg-purple-100 text-purple-700' :
                      field.type === 'Moneda' ? 'bg-yellow-100 text-yellow-700' :
                      field.type === 'Porcentaje' ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {field.type}
                    </span>
                  </div>
                  {expandedField === field.name ? (
                    <ChevronUp className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  )}
                </button>
                
                {expandedField === field.name && (
                  <div className="p-3 bg-white">
                    <p className="text-sm text-gray-600">{field.description}</p>
                    {selectedDataset.sampleData[field.name] && (
                      <div className="mt-2">
                        <p className="text-xs text-gray-500 mb-1">Valores de muestra:</p>
                        <p className="text-xs text-gray-700 font-mono bg-gray-50 p-2 rounded">
                          {selectedDataset.sampleData[field.name].slice(0, 5).join(', ')}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Footer */}
      <div className="flex justify-between items-center pt-6 border-t">
        <button
          onClick={() => setSelectedDataset(null)}
          className="text-gray-600 hover:text-gray-900"
        >
          ← Ver todos los datasets
        </button>
        <div className="text-sm text-gray-500">
          NovaTech Power BI Learning Platform
        </div>
      </div>
    </div>
  )
}

export default Datasets
