import { FC, useState } from 'react'
import { Play, ExternalLink, X } from 'lucide-react'

interface VideoTutorialProps {
  title: string
  duration: string
  youtubeId?: string
  placeholderImage?: string
  description?: string
}

export const VideoTutorial: React.FC<VideoTutorialProps> = ({
  title,
  duration,
  youtubeId,
  placeholderImage = '/video-placeholder.jpg',
  description
}) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const youtubeUrl = youtubeId ? `https://www.youtube.com/watch?v=${youtubeId}` : null
  const embedUrl = youtubeId ? `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0` : null

  const handlePlayClick = () => {
    if (youtubeId) {
      setIsPlaying(true)
    }
  }

  const handleCloseVideo = () => {
    setIsPlaying(false)
  }

  return (
    <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
      {/* Video Player or Thumbnail */}
      <div className="relative aspect-video bg-gray-900">
        {isPlaying && embedUrl ? (
          <div className="relative w-full h-full">
            <iframe
              src={embedUrl}
              title={title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            {/* Close button */}
            <button
              onClick={handleCloseVideo}
              className="absolute top-2 right-2 w-8 h-8 bg-black/70 text-white rounded-full flex items-center justify-center hover:bg-black/90 transition"
              aria-label="Cerrar video"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div 
            className="relative w-full h-full flex items-center justify-center group cursor-pointer"
            onClick={handlePlayClick}
          >
            {youtubeId ? (
              <img
                src={`https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`}
                alt={title}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <span className="text-gray-500 text-6xl">▶</span>
              </div>
            )}
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                <Play size={24} className="text-gray-900 ml-1" fill="currentColor" />
              </div>
            </div>

            {/* Duration Badge */}
            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {duration}
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
        {description && (
          <p className="text-xs text-gray-600 mb-3">{description}</p>
        )}
        
        {youtubeUrl ? (
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs text-blue-600 hover:text-blue-800 transition"
          >
            <ExternalLink size={12} />
            Ver en YouTube
          </a>
        ) : (
          <span className="text-xs text-gray-400 italic">Video próximamente disponible</span>
        )}
      </div>
    </div>
  )
}
