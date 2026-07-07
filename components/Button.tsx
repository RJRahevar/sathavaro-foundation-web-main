import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  className?: string
}

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
}: ButtonProps) {
  const baseStyles =
    'px-8 py-3 rounded-full font-semibold transition-all duration-300 inline-block'

  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 hover:shadow-lg',
    secondary:
      'border-2 border-primary text-primary hover:bg-primary/10 hover:shadow-md',
  }

  const styles = `${baseStyles} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a href={href} className={styles}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={styles}>
      {children}
    </button>
  )
}
