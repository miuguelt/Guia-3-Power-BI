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
      loadFromBackend(userId)
    }
  }, [userId, loadFromBackend])

  return (
    <div className="flex h-screen bg-[#F8F9FA]">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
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
