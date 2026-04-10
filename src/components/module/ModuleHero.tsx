import { FC, ReactNode } from 'react'
import { LucideIcon } from 'lucide-react'

interface ModuleHeroProps {
  phase: string
  moduleNumber: number | string
  title: string
  accentTitle: string
  description: string
  icon: LucideIcon
  iconAnimation?: 'spin' | 'pulse' | 'none'
}

export const ModuleHero: FC<ModuleHeroProps> = ({
  phase,
  moduleNumber,
  title,
  accentTitle,
  description,
  icon: Icon,
  iconAnimation = 'none',
}) => {
  const animationClass = {
    spin: 'animate-spin-slow',
    pulse: 'animate-pulse',
    none: '',
  }[iconAnimation]

  return (
    <div className="bg-gray-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
      <div className="relative z-10 max-w-2xl">
        <div className="bg-novatech-primary/20 text-novatech-primary text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full w-fit mb-4 border border-novatech-primary/30">
          {phase}
        </div>
        <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none">
          {title}: <span className="text-novatech-primary">{accentTitle}</span>
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed mb-0">
          {description}
        </p>
      </div>
      <div className="absolute top-0 right-0 p-12 opacity-10 hidden md:block">
        <Icon size={180} className={animationClass} />
      </div>
    </div>
  )
}
