import { useNetworkStatusNotification } from '../../hooks/useNetworkStatus'
import ErrorMessage from './ErrorMessage'

const NetworkStatusIndicator = () => {
  const {
    showOfflineMessage,
    showSlowConnectionMessage,
    dismissOfflineMessage,
    dismissSlowConnectionMessage
  } = useNetworkStatusNotification()

  if (!showOfflineMessage && !showSlowConnectionMessage) {
    return null
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 p-4">
      {showOfflineMessage && (
        <ErrorMessage
          type="error"
          message="인터넷 연결이 끊어졌습니다"
          details="연결이 복구되면 자동으로 다시 시도됩니다."
          onDismiss={dismissOfflineMessage}
          className="mb-2"
          showIcon={true}
        />
      )}
      
      {showSlowConnectionMessage && (
        <ErrorMessage
          type="warning"
          message="네트워크 연결이 느립니다"
          details="일부 기능이 평소보다 느리게 작동할 수 있습니다."
          onDismiss={dismissSlowConnectionMessage}
          showIcon={true}
        />
      )}
    </div>
  )
}

export default NetworkStatusIndicator