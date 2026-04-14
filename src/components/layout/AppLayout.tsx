import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { useProgressStore } from '../../store/progress'
import { FeedbackButton, FeedbackModal } from '../FeedbackModal'

const AppLayout = () => {
  const loadFromBackend = useProgressStore((s) => s.loadFromBackend)
  const userId = useProgressStore((s) => s.userId)

  useEffect(() => {
    if (userId) {
      loadFromBackend(userId).catch(() => {
        // Silenciar error - localStorage funciona como fallback
      })
    }
  }, [userId, loadFromBackend])

  return (
    <div className="flex h-screen bg-[#F8F9FA]">
      {/* Skip to content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] 
                   focus:bg-novatech-primary focus:text-white focus:px-4 focus:py-2 
                   focus:rounded-lg focus:font-bold focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main id="main-content" className="flex-1 overflow-y-auto" tabIndex={-1}>
          <div className="w-full">
            <Outlet />
          </div>
        </main>
      </div>
      <FeedbackButton />
      <FeedbackModal />
    </div>
  )
}

export default AppLayout
