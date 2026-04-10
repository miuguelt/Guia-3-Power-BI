import { useState } from 'react'
import { useFeedbackStore } from '../store/feedback'
import { X, Bug, Lightbulb, MessageSquare, Send, CheckCircle } from 'lucide-react'

const feedbackTypes = [
  { id: 'bug', label: 'Reportar Bug', icon: Bug, color: 'text-red-600', bgColor: 'bg-red-50', borderColor: 'border-red-200' },
  { id: 'feature', label: 'Sugerir Función', icon: Lightbulb, color: 'text-amber-600', bgColor: 'bg-amber-50', borderColor: 'border-amber-200' },
  { id: 'improvement', label: 'Mejora', icon: MessageSquare, color: 'text-blue-600', bgColor: 'bg-blue-50', borderColor: 'border-blue-200' },
  { id: 'other', label: 'Otro', icon: MessageSquare, color: 'text-gray-600', bgColor: 'bg-gray-50', borderColor: 'border-gray-200' }
] as const

const categories = [
  'Módulos de Contenido',
  'Laboratorios Prácticos',
  'Quizzes',
  'Gamificación',
  'Interfaz de Usuario',
  'Performance',
  'Datasets',
  'Cheat Sheets',
  'Otro'
]

export function FeedbackButton() {
  const { openModal } = useFeedbackStore()

  return (
    <button
      onClick={openModal}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 bg-gray-900 text-white rounded-full shadow-lg hover:bg-gray-800 transition-all hover:shadow-xl hover:scale-105"
    >
      <MessageSquare size={18} />
      <span className="font-bold text-sm">Feedback</span>
    </button>
  )
}

export function FeedbackModal() {
  const { isModalOpen, closeModal, submitFeedback } = useFeedbackStore()
  const [selectedType, setSelectedType] = useState<typeof feedbackTypes[number]['id']>('bug')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isModalOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title.trim() || !description.trim()) return

    setIsSubmitting(true)

    // Simular delay de envío
    await new Promise(resolve => setTimeout(resolve, 500))

    submitFeedback({
      type: selectedType,
      title: title.trim(),
      description: description.trim(),
      category: category || undefined,
      userEmail: email.trim() || undefined
    })

    setIsSubmitting(false)
    setIsSubmitted(true)

    // Resetear después de 3 segundos
    setTimeout(() => {
      setIsSubmitted(false)
      setTitle('')
      setDescription('')
      setCategory('')
      setEmail('')
      setSelectedType('bug')
    }, 3000)
  }

  const handleClose = () => {
    if (!isSubmitting) {
      closeModal()
      // Resetear estado
      setTimeout(() => {
        setIsSubmitted(false)
        setTitle('')
        setDescription('')
        setCategory('')
        setEmail('')
        setSelectedType('bug')
      }, 300)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-auto animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-gray-900">Enviar Feedback</h2>
            <p className="text-sm text-gray-500">Ayúdanos a mejorar la plataforma</p>
          </div>
          <button
            onClick={handleClose}
            disabled={isSubmitting}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors disabled:opacity-50"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">¡Gracias!</h3>
              <p className="text-gray-600">Tu feedback ha sido enviado. Lo revisaremos pronto.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type Selection */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Tipo de Feedback
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {feedbackTypes.map((type) => {
                    const Icon = type.icon
                    const isSelected = selectedType === type.id
                    
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setSelectedType(type.id)}
                        className={`p-3 rounded-xl border-2 transition-all flex items-center gap-2 ${
                          isSelected
                            ? `${type.bgColor} ${type.borderColor}`
                            : 'bg-white border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Icon size={18} className={isSelected ? type.color : 'text-gray-400'} />
                        <span className={`text-sm font-bold ${isSelected ? type.color : 'text-gray-600'}`}>
                          {type.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Categoría (opcional)
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:outline-none text-sm"
                >
                  <option value="">Selecciona una categoría...</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Título <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Resume brevemente el feedback"
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:outline-none text-sm"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Descripción <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe el bug, sugerencia o mejora en detalle..."
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:outline-none text-sm resize-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Email (opcional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Para contactarte si necesitamos más información"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-amber-500 focus:outline-none text-sm"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || !title.trim() || !description.trim()}
                className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Enviar Feedback
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
