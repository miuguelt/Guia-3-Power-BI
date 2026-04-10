import { FC, ReactNode, memo } from 'react'
import { Lightbulb } from 'lucide-react'

interface ProTipProps {
  children: ReactNode
}

const ProTipComponent: FC<ProTipProps> = ({ children }) => {
  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded my-4">
      <div className="flex items-start gap-3">
        <Lightbulb className="text-yellow-600 flex-shrink-0 mt-0.5" size={20} />
        <div className="text-sm text-yellow-800">
          <p className="font-semibold mb-1">💡 Consejo Pro:</p>
          {children}
        </div>
      </div>
    </div>
  )
}

export const ProTip = memo(ProTipComponent)
