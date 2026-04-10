import { FC, ReactNode } from 'react'
import { CheckCircle2, ChevronRight } from 'lucide-react'

interface Step {
  number: number | string
  title: string
  description: ReactNode
}

interface StepGuideProps {
  steps: Step[]
  title?: string
}

export const StepGuide: React.FC<StepGuideProps> = ({ steps, title }) => {
  return (
    <div className="my-8">
      {title && <h3 className="text-xl font-black text-gray-900 tracking-tight mb-8 px-2">{title}</h3>}
      <div className="space-y-4">
        {steps.map((step, idx) => (
          <div key={idx} className="flex gap-6 group">
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-12 h-12 rounded-2xl bg-white border-2 border-gray-100 text-gray-400 group-hover:border-novatech-primary group-hover:text-novatech-primary flex items-center justify-center font-black transition-all shadow-sm">
                {step.number}
              </div>
              {idx < steps.length - 1 && (
                <div className="w-0.5 flex-1 bg-gray-100 my-2 group-hover:bg-novatech-primary/20 transition-colors" />
              )}
            </div>
            <div className="pt-1 pb-8 flex-1 bg-white p-6 rounded-3xl border border-gray-50 shadow-sm hover:shadow-md transition-all group-hover:border-novatech-primary/20">
              <div className="flex items-center gap-2 mb-3">
                <h4 className="font-black text-gray-900 leading-none">{step.title}</h4>
                <div className="h-px flex-1 bg-gray-50 group-hover:bg-novatech-primary/10" />
                <div className="text-novatech-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronRight size={18} />
                </div>
              </div>
              <div className="text-sm text-gray-600 leading-relaxed font-medium">
                {step.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
