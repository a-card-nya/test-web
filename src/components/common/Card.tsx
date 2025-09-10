import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
  shadow?: 'sm' | 'md' | 'lg'
  hover?: boolean
}

const Card = ({ 
  children, 
  className = '', 
  padding = 'md', 
  shadow = 'md',
  hover = false 
}: CardProps) => {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }

  const shadowClasses = {
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg'
  }

  const hoverClass = hover ? 'hover:shadow-lg transition-shadow duration-200' : ''

  return (
    <div className={`
      bg-white rounded-lg border border-gray-200 
      ${paddingClasses[padding]} 
      ${shadowClasses[shadow]} 
      ${hoverClass} 
      ${className}
    `}>
      {children}
    </div>
  )
}

export default Card