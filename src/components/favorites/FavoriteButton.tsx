import { useState } from 'react'
import { Heart } from 'lucide-react'
import { useFavoritesStore, FavoriteItem } from '../../store/favorites'

interface FavoriteButtonProps {
  type: FavoriteItem['type']
  title: string
  description: string
  path: string
  tags?: string[]
  size?: 'sm' | 'md' | 'lg'
}

export const FavoriteButton = ({ 
  type, 
  title, 
  description, 
  path, 
  tags = [],
  size = 'md' 
}: FavoriteButtonProps) => {
  const { isFavorite, toggleFavorite } = useFavoritesStore()
  const [isAnimating, setIsAnimating] = useState(false)
  
  const favorited = isFavorite(path)
  
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 300)
    
    toggleFavorite({
      type,
      title,
      description,
      path,
      tags
    })
  }
  
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  }
  
  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24
  }
  
  return (
    <button
      onClick={handleClick}
      className={`${sizeClasses[size]} rounded-xl flex items-center justify-center transition-all ${
        favorited 
          ? 'bg-rose-100 text-rose-600 hover:bg-rose-200' 
          : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
      } ${isAnimating ? 'scale-110' : 'scale-100'}`}
      title={favorited ? 'Quitar de favoritos' : 'Agregar a favoritos'}
    >
      <Heart 
        size={iconSizes[size]} 
        fill={favorited ? 'currentColor' : 'none'}
        className={`transition-transform ${isAnimating ? 'scale-125' : 'scale-100'}`}
      />
    </button>
  )
}
