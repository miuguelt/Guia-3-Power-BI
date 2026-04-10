import { Card } from '../components/ui/Card'
import { useThemeStore } from '../store/theme'
import { useProgressStore } from '../store/progress'
import { 
  Moon, Sun, Palette, Type, Download, Trash2, 
  CheckCircle, AlertTriangle, RefreshCw
} from 'lucide-react'

const Settings = () => {
  const { isDarkMode, toggleDarkMode, accentColor, setAccentColor, fontSize, setFontSize } = useThemeStore()
  const { modules, userId, lastSynced, syncToBackend } = useProgressStore()

  const accentColors = [
    { name: 'Esmeralda', value: '#10b981', class: 'bg-emerald-500' },
    { name: 'Azul', value: '#3b82f6', class: 'bg-blue-500' },
    { name: 'Púrpura', value: '#8b5cf6', class: 'bg-purple-500' },
    { name: 'Rosa', value: '#ec4899', class: 'bg-pink-500' },
    { name: 'Naranja', value: '#f97316', class: 'bg-orange-500' },
    { name: 'Rojo', value: '#ef4444', class: 'bg-red-500' },
  ]

  const exportProgress = () => {
    const data = {
      modules,
      userId,
      exportDate: new Date().toISOString(),
      version: '1.0'
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `novatech-progress-${userId.slice(0, 8)}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const resetProgress = () => {
    if (confirm('⚠️ ¿Estás seguro? Esto eliminará TODO tu progreso permanentemente.')) {
      localStorage.removeItem('novatech-progress')
      window.location.reload()
    }
  }

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <h1 className="text-4xl font-black tracking-tighter mb-4">
            Configuración
          </h1>
          <p className="text-gray-400 max-w-md leading-relaxed">
            Personaliza tu experiencia de aprendizaje y gestiona tus datos.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Apariencia */}
        <Card title="Apariencia" icon={<Palette size={22} />}>
          <div className="space-y-6">
            {/* Dark Mode */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${isDarkMode ? 'bg-indigo-100 text-indigo-600' : 'bg-amber-100 text-amber-600'}`}>
                  {isDarkMode ? <Moon size={20} /> : <Sun size={20} />}
                </div>
                <div>
                  <p className="font-bold text-gray-900">Modo Oscuro</p>
                  <p className="text-xs text-gray-500">Cambia entre tema claro y oscuro</p>
                </div>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`w-14 h-8 rounded-full transition-all relative ${
                  isDarkMode ? 'bg-indigo-600' : 'bg-gray-300'
                }`}
              >
                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${
                  isDarkMode ? 'left-7' : 'left-1'
                }`} />
              </button>
            </div>

            {/* Accent Color */}
            <div>
              <p className="font-bold text-gray-900 mb-3">Color de Acento</p>
              <div className="flex flex-wrap gap-3">
                {accentColors.map(color => (
                  <button
                    key={color.value}
                    onClick={() => setAccentColor(color.value)}
                    className={`w-12 h-12 rounded-xl ${color.class} transition-all ${
                      accentColor === color.value ? 'ring-4 ring-offset-2 ring-gray-300 scale-110' : 'hover:scale-105'
                    }`}
                    title={color.name}
                  >
                    {accentColor === color.value && <CheckCircle size={20} className="text-white mx-auto" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Font Size */}
            <div>
              <p className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Type size={18} />
                Tamaño de Fuente
              </p>
              <div className="flex gap-2">
                {(['small', 'medium', 'large'] as const).map(size => (
                  <button
                    key={size}
                    onClick={() => setFontSize(size)}
                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${
                      fontSize === size
                        ? 'bg-novatech-primary text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {size === 'small' && 'Pequeño'}
                    {size === 'medium' && 'Medio'}
                    {size === 'large' && 'Grande'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Datos y Sincronización */}
        <Card title="Datos y Sincronización" icon={<Download size={22} />}>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <p className="text-sm text-blue-800">
                <strong>ID de Usuario:</strong> {userId.slice(0, 16)}...
              </p>
              {lastSynced && (
                <p className="text-xs text-blue-600 mt-1">
                  Última sincronización: {new Date(lastSynced).toLocaleString('es-CO')}
                </p>
              )}
            </div>

            <button
              onClick={syncToBackend}
              className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all"
            >
              <RefreshCw size={18} />
              Sincronizar Ahora
            </button>

            <button
              onClick={exportProgress}
              className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all"
            >
              <Download size={18} />
              Exportar Progreso (JSON)
            </button>

            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center gap-3 p-4 bg-red-50 rounded-2xl border border-red-100">
                <AlertTriangle size={24} className="text-red-600" />
                <div className="flex-1">
                  <p className="font-bold text-red-900 text-sm">Zona de Peligro</p>
                  <p className="text-xs text-red-700">Estas acciones no se pueden deshacer</p>
                </div>
              </div>
              <button
                onClick={resetProgress}
                className="w-full mt-3 flex items-center justify-center gap-2 py-3 bg-red-100 text-red-700 rounded-xl font-bold hover:bg-red-200 transition-all"
              >
                <Trash2 size={18} />
                Reiniciar Todo el Progreso
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Settings
