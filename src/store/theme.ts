import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ThemeStore {
  isDarkMode: boolean
  accentColor: string
  fontSize: 'small' | 'medium' | 'large'
  toggleDarkMode: () => void
  setAccentColor: (color: string) => void
  setFontSize: (size: 'small' | 'medium' | 'large') => void
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      isDarkMode: false,
      accentColor: '#10b981', // emerald-500
      fontSize: 'medium',
      toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
      setAccentColor: (color) => set({ accentColor: color }),
      setFontSize: (size) => set({ fontSize: size }),
    }),
    {
      name: 'novatech-theme',
    }
  )
)
