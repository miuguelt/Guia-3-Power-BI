import { useState } from 'react'
import { CheckCircle2, Circle } from 'lucide-react'

interface Evidence {
  id: string
  title: string
  description: string
}

interface EvidenceChecklistProps {
  items: Evidence[]
  onUpdate?: (id: string, checked: boolean) => void
}

export const EvidenceChecklist: React.FC<EvidenceChecklistProps> = ({ items, onUpdate }) => {
  const [checked, setChecked] = useState<Set<string>>(new Set())

  const handleToggle = (id: string) => {
    const newChecked = new Set(checked)
    if (newChecked.has(id)) {
      newChecked.delete(id)
    } else {
      newChecked.add(id)
    }
    setChecked(newChecked)
    onUpdate?.(id, newChecked.has(id))
  }

  const progress = Math.round((checked.size / items.length) * 100)

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 my-6">
      <h3 className="text-lg font-bold text-blue-900 mb-2">📋 Evidencias del Módulo</h3>
      <p className="text-sm text-blue-700 mb-4">
        Marca las evidencias que has completado
      </p>

      <div className="mb-4 bg-white rounded-full h-2 overflow-hidden">
        <div
          className="h-full bg-novatech-primary transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const isChecked = checked.has(item.id)
          return (
            <button
              key={item.id}
              onClick={() => handleToggle(item.id)}
              className="w-full flex items-start gap-3 p-3 rounded-lg hover:bg-blue-100 transition text-left"
            >
              {isChecked ? (
                <CheckCircle2 className="text-novatech-success flex-shrink-0 mt-0.5" size={20} />
              ) : (
                <Circle className="text-blue-300 flex-shrink-0 mt-0.5" size={20} />
              )}
              <div>
                <p className={`font-medium ${isChecked ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                  {item.title}
                </p>
                <p className="text-xs text-gray-600">{item.description}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
