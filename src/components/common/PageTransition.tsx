import { ReactNode, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

interface PageTransitionProps {
  children: ReactNode
  className?: string
  duration?: number
  type?: 'fade' | 'slide' | 'scale' | 'slideUp'
}

const PageTransition = ({ 
  children, 
  className = '',
  duration = 300,
  type = 'fade'
}: PageTransitionProps) => {
  const location = useLocation()
  const [isVisible, setIsVisible] = useState(false)
  const [displayChildren, setDisplayChildren] = useState(children)

  useEffect(() => {
    // Start exit animation
    setIsVisible(false)
    
    // Update children after exit animation
    const timer = setTimeout(() => {
      setDisplayChildren(children)
      setIsVisible(true)
    }, duration / 2)

    return () => clearTimeout(timer)
  }, [location.pathname, children, duration])

  useEffect(() => {
    // Initial mount
    setIsVisible(true)
  }, [])

  const getTransitionClasses = () => {
    const baseClasses = `transition-all duration-${duration} ease-in-out`
    
    switch (type) {
      case 'slide':
        return `${baseClasses} ${
          isVisible 
            ? 'transform translate-x-0 opacity-100' 
            : 'transform translate-x-4 opacity-0'
        }`
      
      case 'slideUp':
        return `${baseClasses} ${
          isVisible 
            ? 'transform translate-y-0 opacity-100' 
            : 'transform translate-y-4 opacity-0'
        }`
      
      case 'scale':
        return `${baseClasses} ${
          isVisible 
            ? 'transform scale-100 opacity-100' 
            : 'transform scale-95 opacity-0'
        }`
      
      default: // fade
        return `${baseClasses} ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`
    }
  }

  return (
    <div className={`${getTransitionClasses()} ${className}`}>
      {displayChildren}
    </div>
  )
}

export default PageTransition