import { Dataset } from '../data/datasetsAdicionales'

/**
 * Exporta datos a formato CSV compatible con Excel
 */
export function exportToCSV(
  data: Record<string, (string | number | Date | null | undefined)[]>,
  filename: string
): void {
  if (!data || Object.keys(data).length === 0) {
    console.error('No hay datos para exportar')
    return
  }

  const columns = Object.keys(data)
  const rowCount = data[columns[0]]?.length || 0

  // Header
  let csv = '\uFEFF' // BOM para Excel UTF-8
  csv += columns.join(';') + '\n'

  // Data rows
  for (let i = 0; i < rowCount; i++) {
    const row = columns.map(col => {
      const value = data[col][i]
      if (value === null || value === undefined) return ''
      if (typeof value === 'number') return value.toString()
      if (value instanceof Date) return value.toLocaleDateString('es-CO')
      // Escape strings that contain semicolons or quotes
      const str = String(value)
      if (str.includes(';') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`
      }
      return str
    })
    csv += row.join(';') + '\n'
  }

  // Create download
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', `${filename}.csv`)
  link.style.visibility = 'hidden'
  
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Exporta un dataset completo a Excel (CSV)
 */
export function exportDatasetToExcel(
  dataset: Dataset, 
  sampleSize: number = 100
): void {
  if (!dataset.sampleData) {
    console.error('El dataset no tiene datos de muestra')
    return
  }

  // Crear estructura de datos para exportar
  const exportData: Record<string, (string | number)[]> = {}
  
  dataset.fields.forEach((field: { name: string }) => {
    const columnData = dataset.sampleData[field.name] || []
    exportData[field.name] = columnData.slice(0, sampleSize).map((val: unknown) => {
      if (val === null || val === undefined) return ''
      if (typeof val === 'number') return val
      if (typeof val === 'string' && !isNaN(Date.parse(val))) {
        // Es fecha
        return val
      }
      return String(val)
    })
  })

  const filename = `${dataset.id}_export_${new Date().toISOString().split('T')[0]}`
  exportToCSV(exportData, filename)
}

/**
 * Genera un reporte de progreso a Excel
 */
export function exportProgressToExcel(
  modules: Array<{
    id: number
    name: string
    completed: boolean
    quizScore: number | null
    evidenceChecked: boolean
  }>,
  userName: string = 'Usuario'
): void {
  const completed = modules.filter(m => m.completed).length
  const withQuiz = modules.filter(m => m.quizScore !== null)
  const avgScore = withQuiz.length > 0
    ? (withQuiz.reduce((sum, m) => sum + (m.quizScore || 0), 0) / withQuiz.length).toFixed(1)
    : 'N/A'
  
  const exportData: Record<string, (string | number)[]> = {
    'Métrica': ['Total Módulos', 'Completados', 'Progreso %', 'Quizzes Hechos', 'Promedio Quiz', 'Evidencias'],
    'Valor': [
      modules.length,
      completed,
      Math.round((completed / modules.length) * 100),
      withQuiz.length,
      avgScore,
      modules.filter(m => m.evidenceChecked).length
    ]
  }

  // Add detail sheet
  const detailData: Record<string, (string | number)[]> = {
    'Módulo': modules.map(m => m.name),
    'Estado': modules.map(m => m.completed ? 'Completado' : 'Pendiente'),
    'Quiz': modules.map(m => m.quizScore !== null ? `${m.quizScore}%` : 'No hecho'),
    'Evidencia': modules.map(m => m.evidenceChecked ? 'Verificada' : 'Pendiente')
  }

  exportToCSV(exportData, `resumen_progreso_${userName}_${new Date().toISOString().split('T')[0]}`)
  
  // Small delay for second file
  setTimeout(() => {
    exportToCSV(detailData, `detalle_progreso_${userName}_${new Date().toISOString().split('T')[0]}`)
  }, 500)
}

/**
 * Exporta datos de tabla genérica
 */
export function exportTableData(
  data: Array<Record<string, string | number | Date | null | undefined>>,
  columns: string[],
  filename: string
): void {
  if (!data || data.length === 0) return

  const exportData: Record<string, (string | number)[]> = {}
  
  columns.forEach(col => {
    exportData[col] = data.map((row: Record<string, unknown>) => {
      const val = row[col]
      if (val === null || val === undefined) return ''
      if (typeof val === 'number') return val
      if (val instanceof Date) return val.toLocaleDateString('es-CO')
      return String(val)
    })
  })

  exportToCSV(exportData, filename)
}
