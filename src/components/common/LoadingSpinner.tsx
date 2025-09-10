import { useEffect, useState } from 'react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  message?: string
  showProgress?: boolean
  progress?: number
  className?: string
  variant?: 'spinner' | 'dots' | 'pulse'
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error'
}

const LoadingSpinner = ({ 
  size = 'md', 
  message, 
  showProgress = false,
  progress = 0,
  className = '',
  variant = 'spinner',
  color = 'primary'
}: LoadingSpinnerProps) => {
  const [dots, setDots] = useState('')

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }

  const colorClasses = {
    primary: 'border-blue-600',
    secondary: 'border-gray-600',
    success: 'border-green-600',
    warning: 'border-yellow-600',
    error: 'border-red-600'
  }

  // Animated dots for loading messages
  useEffect(() => {
    if (variant === 'dots') {
      const interval = setInterval(() => {
        setDots(prev => {
          if (prev === '...') return ''
          return prev + '.'
        })
      }, 500)
      return () => clearInterval(interval)
    }
  }, [variant])

  const renderSpinner = () => {
    switch (variant) {
      case 'dots':
        return (
          <div className="flex space-x-1">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`${sizeClasses[size]} bg-blue-600 rounded-full animate-pulse`}
                style={{
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: '1s'
                }}
              />
            ))}
          </div>
        )
      
      case 'pulse':
        return (
          <div className={`${sizeClasses[size]} bg-blue-600 rounded-full animate-pulse`} />
        )
      
      default:
        return (
          <div className={`animate-spin rounded-full border-2 border-gray-300 ${colorClasses[color]} ${sizeClasses[size]}`} />
        )
    }
  }

  return (
    <div className={`flex flex-col items-center justify-center p-4 ${className}`}>
      {renderSpinner()}
      
      {showProgress && (
        <div className="w-full max-w-xs mt-4">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>진행률</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        </div>
      )}
      
      {message && (
        <p className="mt-3 text-sm text-gray-600 text-center max-w-xs">
          {variant === 'dots' ? `${message}${dots}` : message}
        </p>
      )}
    </div>
  )
}

export default LoadingSpinner