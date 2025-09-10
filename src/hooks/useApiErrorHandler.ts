import { useState, useCallback } from 'react'
import { AxiosError } from 'axios'
import { 
  processApiError, 
  getUserFriendlyErrorMessage, 
  shouldRetryError,
  logApiError,
  ProcessedApiError,
  ApiErrorType
} from '../utils/apiErrorHandler'

interface UseApiErrorHandlerOptions {
  maxRetries?: number
  retryDelay?: number
  onError?: (error: ProcessedApiError) => void
  showToast?: boolean
}

interface ApiErrorState {
  error: ProcessedApiError | null
  isRetrying: boolean
  retryCount: number
}

export const useApiErrorHandler = (options: UseApiErrorHandlerOptions = {}) => {
  const {
    maxRetries = 3,
    retryDelay = 1000,
    onError,
    showToast = false
  } = options

  const [errorState, setErrorState] = useState<ApiErrorState>({
    error: null,
    isRetrying: false,
    retryCount: 0
  })

  const handleError = useCallback((error: AxiosError, context?: string) => {
    const processedError = processApiError(error)
    
    // Log the error
    logApiError(processedError, context)
    
    // Update error state
    setErrorState(prev => ({
      ...prev,
      error: processedError,
      isRetrying: false
    }))

    // Call custom error handler
    if (onError) {
      onError(processedError)
    }

    // Show toast notification if enabled
    if (showToast && typeof window !== 'undefined') {
      // You could integrate with a toast library here
      console.warn('Toast notification:', getUserFriendlyErrorMessage(processedError))
    }

    return processedError
  }, [onError, showToast])

  const retryOperation = useCallback(async <T>(
    operation: () => Promise<T>,
    context?: string
  ): Promise<T> => {
    let lastError: ProcessedApiError | null = null
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        if (attempt > 0) {
          setErrorState(prev => ({
            ...prev,
            isRetrying: true,
            retryCount: attempt
          }))
          
          // Wait before retry
          await new Promise(resolve => setTimeout(resolve, retryDelay * attempt))
        }

        const result = await operation()
        
        // Clear error state on success
        setErrorState({
          error: null,
          isRetrying: false,
          retryCount: 0
        })
        
        return result
      } catch (error) {
        const processedError = handleError(error as AxiosError, context)
        lastError = processedError
        
        // Don't retry if it's not a retryable error
        if (!shouldRetryError(processedError)) {
          break
        }
        
        // Don't retry if we've reached max attempts
        if (attempt === maxRetries) {
          break
        }
      }
    }

    setErrorState(prev => ({
      ...prev,
      isRetrying: false
    }))

    throw lastError
  }, [maxRetries, retryDelay, handleError])

  const clearError = useCallback(() => {
    setErrorState({
      error: null,
      isRetrying: false,
      retryCount: 0
    })
  }, [])

  const retry = useCallback(async <T>(operation: () => Promise<T>) => {
    if (!errorState.error) return
    
    try {
      setErrorState(prev => ({
        ...prev,
        isRetrying: true
      }))
      
      const result = await operation()
      
      setErrorState({
        error: null,
        isRetrying: false,
        retryCount: 0
      })
      
      return result
    } catch (error) {
      handleError(error as AxiosError)
      throw error
    }
  }, [errorState.error, handleError])

  return {
    error: errorState.error,
    isRetrying: errorState.isRetrying,
    retryCount: errorState.retryCount,
    handleError,
    retryOperation,
    clearError,
    retry,
    getUserFriendlyMessage: (error?: ProcessedApiError) => 
      getUserFriendlyErrorMessage(error || errorState.error!),
    canRetry: (error?: ProcessedApiError) => 
      shouldRetryError(error || errorState.error!)
  }
}

// Hook for handling specific API operations with error handling
export const useApiOperation = <T>(
  operation: () => Promise<T>,
  options: UseApiErrorHandlerOptions & {
    onSuccess?: (data: T) => void
    immediate?: boolean
  } = {}
) => {
  const { onSuccess, immediate = false, ...errorOptions } = options
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(immediate)
  
  const errorHandler = useApiErrorHandler(errorOptions)

  const execute = useCallback(async () => {
    try {
      setIsLoading(true)
      errorHandler.clearError()
      
      const result = await errorHandler.retryOperation(operation)
      setData(result)
      
      if (onSuccess) {
        onSuccess(result)
      }
      
      return result
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [operation, errorHandler, onSuccess])

  const retry = useCallback(async () => {
    return execute()
  }, [execute])

  // Execute immediately if requested
  useState(() => {
    if (immediate) {
      execute()
    }
  })

  return {
    data,
    isLoading,
    execute,
    retry,
    ...errorHandler
  }
}