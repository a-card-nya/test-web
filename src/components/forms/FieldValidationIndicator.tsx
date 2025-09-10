interface FieldValidationIndicatorProps {
  isValid: boolean
  isValidating: boolean
  error: string | null
  showSuccess?: boolean
  className?: string
}

const FieldValidationIndicator = ({
  isValid,
  isValidating,
  error,
  showSuccess = true,
  className = ''
}: FieldValidationIndicatorProps) => {
  if (isValidating) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <div className="w-4 h-4 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin" />
        <span className="text-xs text-blue-600">확인 중...</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span className="text-xs text-red-600">{error}</span>
      </div>
    )
  }

  if (isValid && showSuccess) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <span className="text-xs text-green-600">확인됨</span>
      </div>
    )
  }

  return null
}

export default FieldValidationIndicator