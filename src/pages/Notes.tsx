import { useState, useEffect } from 'react'
import { Card } from '../components/ui/Card'
import { useProgressStore } from '../store/progress'
import { 
  BookOpen, Plus, Trash2, Edit2, Save, X, 
  Search, Tag, Calendar, Clock, Filter,
  ChevronDown, ChevronRight, Star
} from 'lucide-react'

interface Note {
  id: string
  title: string
  content: string
  moduleId: number | null
  moduleName: string
  tags: string[]
  createdAt: string
  updatedAt: string
  isFavorite: boolean
}

const NotesSystem = () => {
  const [notes, setNotes] = useState<Note[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
  const modules = useProgressStore((s) => s.modules)

  // Cargar notas desde localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem('novatech-notes')
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
  }, [])

  // Guardar notas en localStorage
  useEffect(() => {
    localStorage.setItem('novatech-notes', JSON.stringify(notes))
  }, [notes])

  const createNewNote = () => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: 'Nueva Nota',
      content: '',
      moduleId: null,
      moduleName: 'General',
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isFavorite: false
    }
    setEditingNote(newNote)
    setIsEditing(true)
  }

  const saveNote = () => {
    if (!editingNote) return
    
    const updatedNote = {
      ...editingNote,
      updatedAt: new Date().toISOString()
    }
    
    const existingIndex = notes.findIndex(n => n.id === updatedNote.id)
    if (existingIndex >= 0) {
      const newNotes = [...notes]
      newNotes[existingIndex] = updatedNote
      setNotes(newNotes)
    } else {
      setNotes([updatedNote, ...notes])
    }
    
    setIsEditing(false)
    setEditingNote(null)
  }

  const deleteNote = (id: string) => {
    if (confirm('¿Eliminar esta nota permanentemente?')) {
      setNotes(notes.filter(n => n.id !== id))
    }
  }

  const toggleFavorite = (id: string) => {
    setNotes(notes.map(n => 
      n.id === id ? { ...n, isFavorite: !n.isFavorite } : n
    ))
  }

  const addTag = (tag: string) => {
    if (!editingNote || !tag.trim()) return
    if (!editingNote.tags.includes(tag.trim())) {
      setEditingNote({
        ...editingNote,
        tags: [...editingNote.tags, tag.trim()]
      })
    }
  }

  const removeTag = (tag: string) => {
    if (!editingNote) return
    setEditingNote({
      ...editingNote,
      tags: editingNote.tags.filter(t => t !== tag)
    })
  }

  // Filtrar notas
  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTag = selectedTag ? note.tags.includes(selectedTag) : true
    const matchesFavorite = showFavoritesOnly ? note.isFavorite : true
    return matchesSearch && matchesTag && matchesFavorite
  })

  // Obtener todas las tags únicas
  const allTags = Array.from(new Set(notes.flatMap(n => n.tags)))

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-white/30">
            Tu Cuaderno de Aprendizaje
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            Notas & <span className="text-yellow-200">Bookmarks</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed mb-6">
            Guarda tus insights, fórmulas DAX favoritas, y apuntes de cada módulo. 
            Todo se sincroniza automáticamente.
          </p>
          <div className="flex gap-4">
            <button
              onClick={createNewNote}
              className="inline-flex items-center gap-2 bg-white text-emerald-700 px-6 py-3 rounded-xl font-bold hover:bg-yellow-300 hover:text-emerald-800 transition-all shadow-lg"
            >
              <Plus size={20} />
              Nueva Nota
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block">
          <BookOpen size={180} />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <div className="text-3xl font-black text-emerald-600">{notes.length}</div>
          <div className="text-xs font-bold text-gray-400 uppercase">Notas Totales</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <div className="text-3xl font-black text-amber-600">{notes.filter(n => n.isFavorite).length}</div>
          <div className="text-xs font-bold text-gray-400 uppercase">Favoritas</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <div className="text-3xl font-black text-blue-600">{allTags.length}</div>
          <div className="text-xs font-bold text-gray-400 uppercase">Tags</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          <div className="text-3xl font-black text-purple-600">
            {notes.filter(n => n.moduleId !== null).length}
          </div>
          <div className="text-xs font-bold text-gray-400 uppercase">Vinculadas</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar - Filtros */}
        <div className="space-y-6">
          {/* Búsqueda */}
          <Card title="Buscar" icon={<Search size={20} />}>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar en notas..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:outline-none"
            />
          </Card>

          {/* Filtros */}
          <Card title="Filtros" icon={<Filter size={20} />}>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showFavoritesOnly}
                  onChange={(e) => setShowFavoritesOnly(e.target.checked)}
                  className="w-5 h-5 text-amber-500 rounded"
                />
                <span className="text-sm font-medium text-gray-700">Solo favoritas</span>
              </label>
              
              {allTags.length > 0 && (
                <div className="pt-3 border-t border-gray-100">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                        className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                          selectedTag === tag
                            ? 'bg-emerald-500 text-white'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Módulos */}
          <Card title="Por Módulo" icon={<BookOpen size={20} />}>
            <div className="space-y-1 max-h-64 overflow-y-auto">
              <button
                onClick={() => setSelectedTag(null)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                <span>Todas las notas</span>
                <span className="text-xs text-gray-400">{notes.length}</span>
              </button>
              {modules.map(mod => {
                const count = notes.filter(n => n.moduleId === mod.id).length
                if (count === 0) return null
                return (
                  <button
                    key={mod.id}
                    onClick={() => setSearchTerm(mod.name)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    <span className="truncate">{mod.name}</span>
                    <span className="text-xs text-gray-400">{count}</span>
                  </button>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          {isEditing ? (
            <Card 
              title={editingNote?.id && notes.find(n => n.id === editingNote.id) ? 'Editar Nota' : 'Nueva Nota'} 
              icon={<Edit2 size={22} />}
            >
              <div className="space-y-4">
                <input
                  type="text"
                  value={editingNote?.title || ''}
                  onChange={(e) => setEditingNote(prev => prev ? { ...prev, title: e.target.value } : null)}
                  placeholder="Título de la nota..."
                  className="w-full text-xl font-bold px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:outline-none"
                />
                
                <select
                  value={editingNote?.moduleId || ''}
                  onChange={(e) => {
                    const moduleId = e.target.value ? parseInt(e.target.value) : null
                    const module = modules.find(m => m.id === moduleId)
                    setEditingNote(prev => prev ? {
                      ...prev,
                      moduleId,
                      moduleName: module?.name || 'General'
                    } : null)
                  }}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-emerald-500 focus:outline-none"
                >
                  <option value="">Sin módulo específico</option>
                  {modules.map(mod => (
                    <option key={mod.id} value={mod.id}>{mod.name}</option>
                  ))}
                </select>

                <textarea
                  value={editingNote?.content || ''}
                  onChange={(e) => setEditingNote(prev => prev ? { ...prev, content: e.target.value } : null)}
                  placeholder="Escribe tu nota aquí... Puedes guardar fórmulas DAX, insights, o cualquier apunte importante."
                  className="w-full h-64 px-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:outline-none resize-none font-mono text-sm"
                />

                {/* Tags */}
                <div className="flex flex-wrap gap-2 items-center">
                  {editingNote?.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
                      <Tag size={12} />
                      {tag}
                      <button onClick={() => removeTag(tag)} className="hover:text-emerald-900">
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    placeholder="Agregar tag..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        addTag(e.currentTarget.value)
                        e.currentTarget.value = ''
                      }
                    }}
                    className="px-3 py-1 rounded-full border border-gray-200 text-xs w-32 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={saveNote}
                    className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-emerald-700 transition-all"
                  >
                    <Save size={16} className="inline mr-2" />
                    Guardar Nota
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false)
                      setEditingNote(null)
                    }}
                    className="px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold text-xs hover:bg-gray-200 transition-all"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredNotes.length === 0 ? (
                <div className="p-12 bg-gray-50 rounded-3xl border border-gray-200 text-center">
                  <BookOpen size={64} className="text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 font-medium text-lg">No hay notas aún</p>
                  <p className="text-gray-400 text-sm mt-2">Crea tu primera nota para guardar apuntes importantes</p>
                  <button
                    onClick={createNewNote}
                    className="mt-6 inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all"
                  >
                    <Plus size={20} />
                    Crear Nota
                  </button>
                </div>
              ) : (
                filteredNotes.map(note => (
                  <div
                    key={note.id}
                    className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-900 text-lg">{note.title}</h3>
                          {note.moduleId !== null && (
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-bold">
                              {note.moduleName}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {formatDate(note.createdAt)}
                          </span>
                          {note.tags.length > 0 && (
                            <span className="flex items-center gap-1">
                              <Tag size={12} />
                              {note.tags.join(', ')}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => toggleFavorite(note.id)}
                          className={`p-2 rounded-lg transition-colors ${
                            note.isFavorite ? 'text-amber-500 bg-amber-50' : 'text-gray-400 hover:bg-gray-100'
                          }`}
                        >
                          <Star size={18} fill={note.isFavorite ? 'currentColor' : 'none'} />
                        </button>
                        <button
                          onClick={() => {
                            setEditingNote(note)
                            setIsEditing(true)
                          }}
                          className="p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => deleteNote(note.id)}
                          className="p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm whitespace-pre-wrap line-clamp-3">{note.content}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default NotesSystem
