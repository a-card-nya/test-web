import { useState, useEffect } from 'react'

interface NetworkStatus {
  isOnline: boolean
  isSlowConnection: boolean
  connectionType: string | null
  effectiveType: string | null
}

export const useNetworkStatus = (): NetworkStatus => {
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>({
    isOnline: navigator.onLine,
    isSlowConnection: false,
    connectionType: null,
    effectiveType: null
  })

  useEffect(() => {
    const updateNetworkStatus = () => {
      const connection = (navigator as any).connection || 
                        (navigator as any).mozConnection || 
                        (navigator as any).webkitConnection

      const isSlowConnection = connection ? 
        (connection.effectiveType === 'slow-2g' || 
         connection.effectiveType === '2g' ||
         connection.downlink < 1) : false

      setNetworkStatus({
        isOnline: navigator.onLine,
        isSlowConnection,
        connectionType: connection?.type || null,
        effectiveType: connection?.effectiveType || null
      })
    }

    const handleOnline = () => {
      updateNetworkStatus()
    }

    const handleOffline = () => {
      setNetworkStatus(prev => ({
        ...prev,
        isOnline: false
      }))
    }

    const handleConnectionChange = () => {
      updateNetworkStatus()
    }

    // Initial status
    updateNetworkStatus()

    // Event listeners
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    const connection = (navigator as any).connection || 
                      (navigator as any).mozConnection || 
                      (navigator as any).webkitConnection

    if (connection) {
      connection.addEventListener('change', handleConnectionChange)
    }

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      
      if (connection) {
        connection.removeEventListener('change', handleConnectionChange)
      }
    }
  }, [])

  return networkStatus
}

// Hook for showing network status notifications
export const useNetworkStatusNotification = () => {
  const networkStatus = useNetworkStatus()
  const [showOfflineMessage, setShowOfflineMessage] = useState(false)
  const [showSlowConnectionMessage, setShowSlowConnectionMessage] = useState(false)

  useEffect(() => {
    if (!networkStatus.isOnline) {
      setShowOfflineMessage(true)
      setShowSlowConnectionMessage(false)
    } else {
      setShowOfflineMessage(false)
      
      if (networkStatus.isSlowConnection) {
        setShowSlowConnectionMessage(true)
        // Auto-hide slow connection message after 5 seconds
        const timer = setTimeout(() => {
          setShowSlowConnectionMessage(false)
        }, 5000)
        
        return () => clearTimeout(timer)
      } else {
        setShowSlowConnectionMessage(false)
      }
    }
  }, [networkStatus.isOnline, networkStatus.isSlowConnection])

  return {
    networkStatus,
    showOfflineMessage,
    showSlowConnectionMessage,
    dismissOfflineMessage: () => setShowOfflineMessage(false),
    dismissSlowConnectionMessage: () => setShowSlowConnectionMessage(false)
  }
}