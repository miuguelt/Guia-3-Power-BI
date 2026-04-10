import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface FeedbackItem {
  id: string
  type: 'bug' | 'feature' | 'improvement' | 'other'
  title: string
  description: string
  category?: string
  screenshot?: string
  userEmail?: string
  createdAt: string
  status: 'new' | 'reviewing' | 'in-progress' | 'completed' | 'rejected'
  adminResponse?: string
}

interface FeedbackStore {
  feedbacks: FeedbackItem[]
  isModalOpen: boolean
  
  // Actions
  submitFeedback: (feedback: Omit<FeedbackItem, 'id' | 'createdAt' | 'status'>) => void
  openModal: () => void
  closeModal: () => void
  toggleModal: () => void
  getFeedbackCount: () => number
  getFeedbackByType: (type: FeedbackItem['type']) => FeedbackItem[]
  updateFeedbackStatus: (id: string, status: FeedbackItem['status']) => void
}

export const useFeedbackStore = create<FeedbackStore>()(
  persist(
    (set, get) => ({
      feedbacks: [],
      isModalOpen: false,

      submitFeedback: (feedbackData) => {
        const newFeedback: FeedbackItem = {
          ...feedbackData,
          id: `feedback-${Date.now()}`,
          createdAt: new Date().toISOString(),
          status: 'new'
        }

        set((state) => ({
          feedbacks: [newFeedback, ...state.feedbacks],
          isModalOpen: false
        }))

        // Aquí se podría enviar a un backend
        console.log('Feedback submitted:', newFeedback)
      },

      openModal: () => set({ isModalOpen: true }),
      closeModal: () => set({ isModalOpen: false }),
      toggleModal: () => set((state) => ({ isModalOpen: !state.isModalOpen })),

      getFeedbackCount: () => get().feedbacks.length,

      getFeedbackByType: (type) => {
        return get().feedbacks.filter(f => f.type === type)
      },

      updateFeedbackStatus: (id, status) => {
        set((state) => ({
          feedbacks: state.feedbacks.map(f =>
            f.id === id ? { ...f, status } : f
          )
        }))
      }
    }),
    {
      name: 'feedback-storage'
    }
  )
)
