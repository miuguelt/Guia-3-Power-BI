import { useState } from 'react'
import { AlertCircle, ChevronDown } from 'lucide-react'

interface TroubleItem {
  problem: string
  solution: string
}

interface TroubleShootProps {
  items: TroubleItem[]
}

export const TroubleShoot: React.FC<TroubleShootProps> = ({ items }) => {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <div className="bg-red-50 border-l-4 border-red-400 rounded-lg overflow-hidden my-4">
      <div className="p-4 bg-red-100">
        <div className="flex items-center gap-2">
          <AlertCircle className="text-red-600" size={20} />
          <h4 className="font-semibold text-red-900">¿Algo salió mal?</h4>
        </div>
      </div>
      <div className="divide-y">
        {items.map((item, idx) => (
          <button
            key={idx}
            onClick={() => setExpanded(expanded === idx ? null : idx)}
            className="w-full p-4 text-left hover:bg-red-100 transition flex items-center justify-between"
          >
            <span className="font-medium text-red-900">{item.problem}</span>
            <ChevronDown
              size={18}
              className={`text-red-600 transition-transform ${
                expanded === idx ? 'rotate-180' : ''
              }`}
            />
          </button>
        ))}
      </div>
      {expanded !== null && (
        <div className="p-4 bg-white border-t-2 border-red-200">
          <p className="text-gray-700">{items[expanded].solution}</p>
        </div>
      )}
    </div>
  )
}
