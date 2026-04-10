import { FC, ReactNode, memo } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  title?: string
  icon?: ReactNode
  subtitle?: string
}

const CardComponent: FC<CardProps> = ({ children, className = '', title, icon, subtitle }) => {
  return (
    <div className={`bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden transition-all hover:shadow-md ${className}`}>
      {(title || icon) && (
        <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
          <div className="flex items-center gap-3">
            {icon && (
              <div className="p-2 bg-novatech-primary/10 text-novatech-primary rounded-xl">
                {typeof icon === 'string' ? <span className="text-xl">{icon}</span> : icon}
              </div>
            )}
            <div>
              <h3 className="font-black text-gray-900 tracking-tight leading-none">{title}</h3>
              {subtitle && <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1.5">{subtitle}</p>}
            </div>
          </div>
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  )
}

export const Card = memo(CardComponent)
