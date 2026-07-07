import { ReactNode } from 'react'

interface IconCardProps {
  icon: ReactNode
  title: string
  description?: string
  stat?: string
  variant?: 'default' | 'highlight'
}

export default function IconCard({
  icon,
  title,
  description,
  stat,
  variant = 'default',
}: IconCardProps) {
  return (
    <div
      className={`rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        variant === 'highlight'
          ? 'bg-gradient-to-br from-blue-50 to-green-50 border border-blue-100'
          : 'bg-white border border-slate-200 shadow-md hover:shadow-xl'
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 p-4 rounded-full bg-blue-100 text-blue-600">
          {icon}
        </div>
        {stat && (
          <div className="text-4xl font-bold text-blue-600 mb-2">{stat}</div>
        )}
        <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
        {description && (
          <p className="text-slate-600 text-sm leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
