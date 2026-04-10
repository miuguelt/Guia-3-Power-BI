import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface FavoriteItem {
  id: string
  type: 'dataset' | 'dax' | 'cheatsheet' | 'module' | 'lab' | 'note'
  title: string
  description: string
  path: string
  tags: string[]
  addedAt: string
}

interface FavoritesStore {
  favorites: FavoriteItem[]
  addFavorite: (item: Omit<FavoriteItem, 'id' | 'addedAt'>) => void
  removeFavorite: (id: string) => void
  isFavorite: (path: string) => boolean
  getFavoritesByType: (type: FavoriteItem['type']) => FavoriteItem[]
  toggleFavorite: (item: Omit<FavoriteItem, 'id' | 'addedAt'>) => void
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      
      addFavorite: (item) => {
        const newFavorite: FavoriteItem = {
          ...item,
          id: crypto.randomUUID(),
          addedAt: new Date().toISOString()
        }
        set((state) => ({
          favorites: [newFavorite, ...state.favorites]
        }))
      },
      
      removeFavorite: (id) => {
        set((state) => ({
          favorites: state.favorites.filter(f => f.id !== id)
        }))
      },
      
      isFavorite: (path) => {
        return get().favorites.some(f => f.path === path)
      },
      
      getFavoritesByType: (type) => {
        return get().favorites.filter(f => f.type === type)
      },
      
      toggleFavorite: (item) => {
        const existing = get().favorites.find(f => f.path === item.path)
        if (existing) {
          get().removeFavorite(existing.id)
        } else {
          get().addFavorite(item)
        }
      }
    }),
    {
      name: 'novatech-favorites'
    }
  )
)
