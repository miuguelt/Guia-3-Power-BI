import { useState } from 'react'
import { useProgressStore } from '../../store/progress'
import { GlobalSearch } from '../GlobalSearch'
import { BookOpen, Cloud, Copy, Check, AlertCircle, Loader, User } from 'lucide-react'

export const Header = () => {
  const getProgress = useProgressStore((s) => s.getOverallProgress)
  const progress = getProgress()
  const syncToBackend = useProgressStore((s) => s.syncToBackend)
  const loadFromBackend = useProgressStore((s) => s.loadFromBackend)
  const userId = useProgressStore((s) => s.userId)
  const displayName = useProgressStore((s) => s.displayName)
  const syncStatus = useProgressStore((s) => s.syncStatus)
  const lastSynced = useProgressStore((s) => s.lastSynced)

  const [copied, setCopied] = useState(false)
  const [userIdInput, setUserIdInput] = useState('')
  const [showLoadModal, setShowLoadModal] = useState(false)

  const handleCopyUserId = () => {
    navigator.clipboard.writeText(userId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleLoadSession = async () => {
    if (userIdInput.trim()) {
      await loadFromBackend(userIdInput.trim())
      setUserIdInput('')
      setShowLoadModal(false)
    }
  }

  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center px-6 sticky top-0 z-30 shadow-sm">
      <div className="flex-1 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-novatech-primary/10 p-2 rounded-lg text-novatech-primary">
            <BookOpen size={20} />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-gray-900 leading-none">NovaTech BI</h1>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">Plataforma Educativa</p>
          </div>
        </div>

        {/* Search */}
        <div className="hidden md:block flex-1 max-w-md mx-8" role="search" aria-label="Buscar en la plataforma">
          <GlobalSearch />
        </div>

        <div className="flex items-center gap-6">
          {/* Progress Mini */}
          <div className="hidden md:flex flex-col items-end gap-1 w-48">
            <div className="flex justify-between w-full text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              <span>Tu Progreso</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden border border-gray-200">
              <div
                className="h-full bg-novatech-primary transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="h-8 w-px bg-gray-200 hidden sm:block"></div>

          {/* Sync & User */}
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-900 leading-none">{displayName}</p>
              <div className="flex items-center gap-2 mt-1">
                <button 
                  onClick={handleCopyUserId}
                  className="text-[10px] text-gray-400 hover:text-novatech-primary transition font-mono flex items-center gap-1"
                >
                  ID: {userId.slice(0, 8)}... {copied ? <Check size={10} /> : <Copy size={10} />}
                </button>
                <span className="text-gray-300 text-[10px]">|</span>
                <button 
                  onClick={() => setShowLoadModal(true)}
                  className="text-[10px] text-novatech-primary hover:underline font-bold uppercase tracking-tighter"
                >
                  Cargar
                </button>
              </div>
            </div>
            
            <button
              onClick={() => syncToBackend()}
              className={`p-2 rounded-xl transition-all ${
                syncStatus === 'success' ? 'bg-green-50 text-green-600' : 
                syncStatus === 'error' ? 'bg-red-50 text-red-600' :
                'bg-gray-50 text-gray-400 hover:bg-novatech-primary hover:text-white shadow-sm'
              }`}
              title={lastSynced ? `Último guardado: ${new Date(lastSynced).toLocaleTimeString()}` : 'Guardar progreso'}
              aria-label={syncStatus === 'success' ? 'Progreso guardado exitosamente' : 
                         syncStatus === 'error' ? 'Error al guardar progreso' : 
                         syncStatus === 'pending' ? 'Guardando progreso...' : 
                         'Guardar progreso en la nube'}
              aria-live="polite"
              disabled={syncStatus === 'pending'}
            >
              {syncStatus === 'pending' ? (
                <Loader size={18} className="animate-spin" aria-hidden="true" />
              ) : syncStatus === 'success' ? (
                <Check size={18} aria-hidden="true" />
              ) : syncStatus === 'error' ? (
                <AlertCircle size={18} aria-hidden="true" />
              ) : (
                <Cloud size={18} aria-hidden="true" />
              )}
            </button>
            
            <button 
              className="bg-novatech-primary text-white p-2 rounded-xl hover:bg-novatech-secondary transition shadow-md"
              aria-label="Perfil de usuario"
            >
              <User size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Load Session Modal - Accessible */}
      {showLoadModal && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-[100] backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          aria-describedby="modal-description"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowLoadModal(false)
              setUserIdInput('')
            }
          }}
        >
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full border border-gray-100">
            <h3 id="modal-title" className="text-xl font-bold text-gray-900 mb-2">Cargar Sesión</h3>
            <p id="modal-description" className="text-sm text-gray-500 mb-6">
              Ingresa tu ID de usuario para recuperar tu progreso desde la nube.
            </p>
            <input
              type="text"
              placeholder="Ej: 12345678-abcd..."
              value={userIdInput}
              onChange={(e) => setUserIdInput(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl mb-6 text-gray-900 focus:ring-2 focus:ring-novatech-primary focus:border-transparent outline-none transition"
              aria-label="ID de usuario"
              autoFocus
            />
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => {
                  setShowLoadModal(false)
                  setUserIdInput('')
                }}
                className="px-5 py-2.5 text-gray-500 font-bold hover:bg-gray-100 rounded-xl transition"
                aria-label="Cancelar carga de sesión"
              >
                Cancelar
              </button>
              <button
                onClick={handleLoadSession}
                disabled={!userIdInput.trim()}
                className="px-6 py-2.5 bg-novatech-primary text-white font-bold rounded-xl hover:bg-novatech-secondary disabled:opacity-50 shadow-lg shadow-novatech-primary/30 transition"
                aria-label="Cargar datos de sesión"
              >
                Cargar Datos
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
