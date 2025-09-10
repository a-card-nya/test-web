import { ApiErrorType } from '../../utils/apiErrorHandler'

export interface ErrorMessageProps {
  message: string
  type?: 'error' | 'warning' | 'info'
  errorType?: ApiErrorType
  onRetry?: () => void
  onDismiss?: () => void
  className?: string
  showIcon?: boolean
  retryText?: string
  details?: string
}

const ErrorMessage = ({ 
  message, 
  type = 'error',
  errorType,
  onRetry, 
  onDismiss,
  className = '',
  showIcon = true,
  retryText = '다시 시도',
  details
}: ErrorMessageProps) => {
  const getErrorStyles = () => {
    switch (type) {
      case 'warning':
        return {
          container: 'bg-yellow-50 border-yellow-200',
          icon: 'text-yellow-400',
          text: 'text-yellow-800',
          button: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
        }
      case 'info':
        return {
          container: 'bg-blue-50 border-blue-200',
          icon: 'text-blue-400',
          text: 'text-blue-800',
          button: 'bg-blue-100 text-blue-800 hover:bg-blue-200'
        }
      default:
        return {
          container: 'bg-red-50 border-red-200',
          icon: 'text-red-400',
          text: 'text-red-800',
          button: 'bg-red-100 text-red-800 hover:bg-red-200'
        }
    }
  }

  const getErrorIcon = () => {
    switch (type) {
      case 'warning':
        return (
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        )
      case 'info':
        return (
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        )
      default:
        return (
          <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        )
    }
  }

  const shouldShowRetry = () => {
    if (!onRetry) return false
    
    // Don't show retry for validation errors
    if (errorType === ApiErrorType.VALIDATION_ERROR) return false
    if (errorType === ApiErrorType.AUTHENTICATION_ERROR) return false
    if (errorType === ApiErrorType.AUTHORIZATION_ERROR) return false
    
    return true
  }

  const styles = getErrorStyles()

  return (
    <div className={`border rounded-lg p-4 ${styles.container} ${className}`}>
      <div className="flex items-start">
        {showIcon && (
          <div className="flex-shrink-0">
            <div className={styles.icon}>
              {getErrorIcon()}
            </div>
          </div>
        )}
        <div className={`${showIcon ? 'ml-3' : ''} flex-1`}>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className={`text-sm font-medium ${styles.text}`}>
                {message}
              </p>
              {details && (
                <p className={`text-xs mt-1 ${styles.text} opacity-75`}>
                  {details}
                </p>
              )}
            </div>
            {onDismiss && (
              <button
                onClick={onDismiss}
                className={`ml-3 ${styles.icon} hover:opacity-75`}
                aria-label="닫기"
              >
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>
          
          {shouldShowRetry() && (
            <div className="mt-3">
              <button
                onClick={onRetry}
                className={`text-sm px-3 py-1 rounded-md transition-colors ${styles.button}`}
              >
                {retryText}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ErrorMessage