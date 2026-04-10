import { Loader2 } from 'lucide-react'

export const PageLoader = () => (
  <div className="flex items-center justify-center h-[60vh]">
    <div className="flex flex-col items-center gap-4">
      <Loader2 className="w-10 h-10 text-novatech-primary animate-spin" />
      <p className="text-gray-500 font-medium">Cargando...</p>
    </div>
  </div>
)
