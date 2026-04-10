import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { useFavoritesStore } from '../store/favorites'
import { 
  Heart, Trash2, Database, Calculator, BookOpen, 
  Beaker, FileText, Filter, Search, ExternalLink,
  Tag
} from 'lucide-react'

const Favorites = () => {
  const { favorites, removeFavorite } = useFavoritesStore()
  const [filter, setFilter] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  
  const typeLabels: Record<string, { label: string; icon: any; color: string }> = {
    dataset: { label: 'Dataset', icon: Database, color: 'text-blue-600 bg-blue-50' },
    dax: { label: 'Fórmula DAX', icon: Calculator, color: 'text-purple-600 bg-purple-50' },
    cheatsheet: { label: 'Cheat Sheet', icon: FileText, color: 'text-emerald-600 bg-emerald-50' },
    module: { label: 'Módulo', icon: BookOpen, color: 'text-amber-600 bg-amber-50' },
    lab: { label: 'Laboratorio', icon: Beaker, color: 'text-rose-600 bg-rose-50' },
    note: { label: 'Nota', icon: FileText, color: 'text-pink-600 bg-pink-50' }
  }
  
  const filteredFavorites = favorites.filter(item => {
    const matchesFilter = filter ? item.type === filter : true
    const matchesSearch = searchTerm 
      ? item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      : true
    return matchesFilter && matchesSearch
  })
  
  const getTypeCount = (type: string) => favorites.filter(f => f.type === type).length
  
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-500 to-pink-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <div className="bg-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-white/30">
            Colección Personal
          </div>
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
            Mis <span className="text-yellow-200">Favoritos</span>
          </h1>
          <p className="text-white/90 text-lg leading-relaxed max-w-xl">
            Guarda datasets, fórmulas DAX, cheat sheets y cualquier contenido importante para acceder rápidamente.
          </p>
        </div>
        <Heart size={180} className="absolute top-0 right-0 opacity-10" />
      </div>
      
      {/* Stats */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
        {Object.entries(typeLabels).map(([type, config]) => {
          const count = getTypeCount(type)
          const Icon = config.icon
          return (
            <button
              key={type}
              onClick={() => setFilter(filter === type ? null : type)}
              className={`p-4 rounded-2xl border-2 transition-all text-center ${
                filter === type 
                  ? 'border-rose-500 bg-rose-50' 
                  : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              <Icon size={24} className={`mx-auto mb-2 ${config.color.split(' ')[0]}`} />
              <div className="text-2xl font-black text-gray-900">{count}</div>
              <div className="text-[10px] font-bold text-gray-400 uppercase">{config.label}</div>
            </button>
          )
        })}
      </div>
      
      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar en favoritos..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-rose-500 focus:outline-none"
          />
        </div>
        {filter && (
          <button
            onClick={() => setFilter(null)}
            className="px-4 py-2 bg-gray-100 text-gray-600 rounded-xl font-medium hover:bg-gray-200 transition-all"
          >
            Limpiar filtro
          </button>
        )}
      </div>
      
      {/* Favorites List */}
      <div className="space-y-4">
        {filteredFavorites.length === 0 ? (
          <div className="p-12 bg-gray-50 rounded-3xl border border-gray-200 text-center">
            <Heart size={64} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium text-lg">
              {favorites.length === 0 
                ? 'No tienes favoritos aún' 
                : 'No hay resultados para tu búsqueda'}
            </p>
            <p className="text-gray-400 text-sm mt-2">
              {favorites.length === 0 
                ? 'Haz clic en el ícono de corazón para guardar contenido' 
                : 'Intenta con otros términos de búsqueda'}
            </p>
          </div>
        ) : (
          filteredFavorites.map(item => {
            const config = typeLabels[item.type]
            const Icon = config.icon
            
            return (
              <div 
                key={item.id} 
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${config.color}`}>
                    <Icon size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${config.color}`}>
                        {config.label}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(item.addedAt).toLocaleDateString('es-CO')}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                    {item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {item.tags.map(tag => (
                          <span key={tag} className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                            <Tag size={10} />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link
                      to={item.path}
                      className="p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                      title="Ir al contenido"
                    >
                      <ExternalLink size={20} />
                    </Link>
                    <button
                      onClick={() => removeFavorite(item.id)}
                      className="p-2 text-gray-400 hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-colors"
                      title="Eliminar de favoritos"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default Favorites
