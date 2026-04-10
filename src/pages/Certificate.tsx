import { useState, useRef } from 'react'
import { Card } from '../components/ui/Card'
import { useToast } from '../components/ui/Toast'
import { useProgressStore } from '../store/progress'
import { Award, Download, Share2, CheckCircle, Clock, AlertCircle } from 'lucide-react'

const Certificate = () => {
  const modules = useProgressStore((s) => s.modules)
  const { addToast } = useToast()
  const certificateRef = useRef<HTMLDivElement>(null)
  const [studentName, setStudentName] = useState('')
  const [isEditing, setIsEditing] = useState(true)

  // Calcular estadísticas
  const completedModules = modules.filter(m => m.completed).length
  const totalModules = modules.length
  const completionPercentage = Math.round((completedModules / totalModules) * 100)
  const averageScore = modules.length > 0
    ? Math.round(modules.reduce((acc, m) => acc + (m.quizScore || 0), 0) / modules.length)
    : 0

  // Módulos requeridos para certificado
  const requiredModules = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] // M0-M8 + Proyecto Final
  const hasCompletedRequired = requiredModules.every(id => 
    modules.find(m => m.id === id)?.completed
  )

  // Fecha de completitud
  const completionDate = new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  // ID único del certificado
  const certificateId = `NT-PBI-${Date.now().toString(36).toUpperCase()}`

  const handleDownload = () => {
    if (!certificateRef.current || !studentName) return
    
    // Crear canvas para exportar
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Configurar dimensiones (A4 horizontal)
    canvas.width = 1200
    canvas.height = 800

    // Fondo
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, '#1e3a5f')
    gradient.addColorStop(1, '#2E86AB')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Borde decorativo
    ctx.strokeStyle = '#F18F01'
    ctx.lineWidth = 8
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80)
    
    // Línea interna
    ctx.strokeStyle = '#44BBA4'
    ctx.lineWidth = 4
    ctx.strokeRect(55, 55, canvas.width - 110, canvas.height - 110)

    // Título
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 48px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('CERTIFICADO DE COMPLETITUD', canvas.width / 2, 150)

    // Subtítulo
    ctx.font = '28px Arial'
    ctx.fillStyle = '#F18F01'
    ctx.fillText('NovaTech Power BI Learning Platform', canvas.width / 2, 200)

    // Línea separadora
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(300, 230)
    ctx.lineTo(900, 230)
    ctx.stroke()

    // Texto principal
    ctx.fillStyle = '#ffffff'
    ctx.font = '24px Arial'
    ctx.fillText('Otorgado a:', canvas.width / 2, 290)

    // Nombre del estudiante
    ctx.font = 'bold 52px Arial'
    ctx.fillStyle = '#44BBA4'
    ctx.fillText(studentName || 'Estudiante', canvas.width / 2, 360)

    // Descripción
    ctx.fillStyle = '#ffffff'
    ctx.font = '22px Arial'
    ctx.fillText('Por completar exitosamente el programa de formación en', canvas.width / 2, 430)
    ctx.font = 'bold 28px Arial'
    ctx.fillStyle = '#F18F01'
    ctx.fillText('Power BI Desktop y Análisis de Datos', canvas.width / 2, 470)

    // Estadísticas
    ctx.fillStyle = '#ffffff'
    ctx.font = '20px Arial'
    ctx.fillText(`Módulos completados: ${completedModules} de ${totalModules}`, canvas.width / 2, 530)
    ctx.fillText(`Promedio de evaluaciones: ${averageScore}%`, canvas.width / 2, 560)
    ctx.fillText(`Fecha: ${completionDate}`, canvas.width / 2, 590)

    // ID del certificado
    ctx.font = '16px Arial'
    ctx.fillStyle = '#aaaaaa'
    ctx.fillText(`ID: ${certificateId}`, canvas.width / 2, 700)

    // Descargar
    const link = document.createElement('a')
    link.download = `certificado-powerbi-${studentName.replace(/\s+/g, '-').toLowerCase()}.png`
    link.href = canvas.toDataURL()
    link.click()
  }

  const handleShare = async () => {
    const shareData = {
      title: 'Certificado NovaTech Power BI',
      text: `¡He completado el curso de Power BI en NovaTech! ${completionPercentage}% de progreso.`,
      url: window.location.href
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      // Copiar al portapapeles
      navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`)
      addToast({
        type: 'success',
        message: '¡Enlace copiado al portapapeles!',
        duration: 3000
      })
    }
  }

  // Si no ha completado los módulos requeridos
  if (!hasCompletedRequired) {
    const missingModules = requiredModules.filter(id => 
      !modules.find(m => m.id === id)?.completed
    )

    return (
      <div className="p-8 max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-4 mb-4">
            <AlertCircle className="w-10 h-10" />
            <h1 className="text-3xl font-bold">Certificado Pendiente</h1>
          </div>
          <p className="text-lg opacity-90">
            Completa todos los módulos requeridos para obtener tu certificado de finalización.
          </p>
        </div>

        <Card title="📊 Tu Progreso" icon={<Clock className="w-5 h-5" />}>
          <div className="space-y-6">
            {/* Barra de progreso */}
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-medium">Progreso General</span>
                <span className="font-bold text-blue-600">{completionPercentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-blue-600 h-3 rounded-full transition-all"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>

            {/* Módulos completados */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-green-600">{completedModules}</div>
                <div className="text-sm text-green-800">Módulos Completados</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-blue-600">{averageScore}%</div>
                <div className="text-sm text-blue-800">Promedio de Quiz</div>
              </div>
            </div>

            {/* Módulos faltantes */}
            {missingModules.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-900 mb-2">
                  Módulos pendientes ({missingModules.length}):
                </h4>
                <ul className="space-y-1">
                  {missingModules.map(id => {
                    const labels: Record<number, string> = {
                      0: '📦 M0: Preparación',
                      1: '📚 M1: Fundamentos', 
                      2: '⚙️ M2: Power Query',
                      3: '📊 M3: DAX',
                      4: '📈 M4: Viz. Básicas',
                      5: '🎮 M5: Interactividad',
                      6: '🎨 M6: Diseño',
                      7: '🔬 M7: Análisis',
                      8: '📤 M8: Publicación',
                      9: '🏆 Proyecto Final'
                    }
                    return (
                      <li key={id} className="text-sm text-yellow-800 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        {labels[id] || `Módulo ${id}`}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>
        </Card>
      </div>
    )
  }

  // Vista del certificado disponible
  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl p-8 mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Award className="w-10 h-10" />
          <h1 className="text-3xl font-bold">¡Felicitaciones!</h1>
        </div>
        <p className="text-lg opacity-90">
          Has completado exitosamente todos los módulos del curso. Tu certificado está listo.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Formulario de nombre */}
        <Card title="✏️ Personalizar Certificado" icon={<CheckCircle className="w-5 h-5" />}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre completo (como aparecerá en el certificado)
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Ej: Juan Pérez García"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">Resumen de Logros</h4>
              <ul className="space-y-2 text-sm text-blue-800">
                <li className="flex justify-between">
                  <span>Módulos completados:</span>
                  <span className="font-bold">{completedModules} de {totalModules}</span>
                </li>
                <li className="flex justify-between">
                  <span>Promedio general:</span>
                  <span className="font-bold">{averageScore}%</span>
                </li>
                <li className="flex justify-between">
                  <span>Fecha de finalización:</span>
                  <span className="font-bold">{completionDate}</span>
                </li>
                <li className="flex justify-between">
                  <span>ID del certificado:</span>
                  <span className="font-mono text-xs">{certificateId}</span>
                </li>
              </ul>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleDownload}
                disabled={!studentName}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium"
              >
                <Download className="w-5 h-5" />
                Descargar Certificado
              </button>
              <button
                onClick={handleShare}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium"
              >
                <Share2 className="w-5 h-5" />
                Compartir
              </button>
            </div>

            {!studentName && (
              <p className="text-sm text-red-600 text-center">
                Ingresa tu nombre para descargar el certificado
              </p>
            )}
          </div>
        </Card>

        {/* Preview del certificado */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Vista Previa</h3>
          <div 
            ref={certificateRef}
            className="bg-gradient-to-br from-blue-900 to-blue-700 text-white p-8 rounded-xl shadow-lg border-4 border-yellow-400 aspect-[3/2] flex flex-col items-center justify-center text-center"
          >
            <div className="text-yellow-400 text-6xl mb-4">🏆</div>
            <h2 className="text-2xl font-bold mb-2">CERTIFICADO</h2>
            <p className="text-blue-200 mb-4">NovaTech Power BI</p>
            <div className="w-32 h-0.5 bg-yellow-400 mb-4" />
            <p className="text-sm text-blue-200 mb-2">Otorgado a:</p>
            <p className="text-2xl font-bold text-yellow-400 mb-4">
              {studentName || 'Tu Nombre Aquí'}
            </p>
            <p className="text-sm text-blue-200 mb-1">Por completar el programa de</p>
            <p className="text-lg font-semibold">Power BI Desktop</p>
            <div className="mt-auto text-xs text-blue-300">
              {completionDate} • {certificateId}
            </div>
          </div>
        </div>
      </div>

      {/* Contenido del curso completado */}
      <Card title="📚 Contenido Completado" className="mt-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.filter(m => m.completed).map(mod => {
            const labels: Record<number, string> = {
              0: '📦 Preparación', 1: '📚 Fundamentos', 2: '⚙️ Power Query',
              3: '📊 DAX', 4: '📈 Viz. Básicas', 5: '🎮 Interactividad',
              6: '🎨 Diseño', 7: '🔬 Análisis Avanzado', 8: '📤 Publicación',
              9: '🏆 Proyecto Final', 10: '🧪 Lab. DAX', 11: '🌍 Demografía'
            }
            return (
              <div key={mod.id} className="flex items-center gap-3 bg-green-50 p-3 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-900">{labels[mod.id]}</p>
                  <p className="text-xs text-green-700">Quiz: {mod.quizScore}%</p>
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

export default Certificate
