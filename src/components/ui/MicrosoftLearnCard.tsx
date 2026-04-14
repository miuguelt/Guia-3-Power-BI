import { ExternalLink, BookOpen, GraduationCap } from 'lucide-react'

interface MicrosoftLearnCardProps {
  title?: string
  description?: string
  url: string
  duration?: string
  level?: 'Principiante' | 'Intermedio' | 'Avanzado'
  className?: string
}

export function MicrosoftLearnCard({
  title = '🎓 Recurso Oficial Microsoft Learn',
  description = 'Complementa tu aprendizaje con el contenido oficial de Microsoft. Curso gratuito con certificación.',
  url,
  duration = '45 min',
  level = 'Principiante',
  className = ''
}: MicrosoftLearnCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`block group relative overflow-hidden rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-blue-50/50 p-6 transition-all hover:shadow-lg hover:shadow-blue-500/10 hover:border-blue-300 ${className}`}
    >
      {/* Badge Microsoft */}
      <div className="absolute -right-12 -top-12 w-24 h-24 bg-blue-600 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500" />
      
      <div className="relative flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
            <GraduationCap size={24} />
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
              {title}
            </h3>
            <ExternalLink size={14} className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            {description}
          </p>
          
          <div className="flex items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
              <BookOpen size={12} />
              {duration}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 rounded-full font-medium">
              {level}
            </span>
            <span className="text-blue-600 font-medium group-hover:underline">
              Comenzar ahora →
            </span>
          </div>
        </div>
      </div>
    </a>
  )
}
