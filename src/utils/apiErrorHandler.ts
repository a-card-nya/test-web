import { AxiosError } from 'axios'
import { ErrorResponse } from '../types/common'

// Error types for better error handling
export enum ApiErrorType {
  NETWORK_ERROR = 'NETWORK_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  AUTHENTICATION_ERROR = 'AUTHENTICATION_ERROR',
  AUTHORIZATION_ERROR = 'AUTHORIZATION_ERROR',
  NOT_FOUND_ERROR = 'NOT_FOUND_ERROR',
  CONFLICT_ERROR = 'CONFLICT_ERROR',
  RATE_LIMIT_ERROR = 'RATE_LIMIT_ERROR',
  SERVER_ERROR = 'SERVER_ERROR',
  UNKNOWN_ERROR = 'UNKNOWN_ERROR',
}

export interface ProcessedApiError {
  type: ApiErrorType
  message: string
  originalError: AxiosError
  statusCode?: number
  details?: any
}

// Process API errors into a consistent format
export const processApiError = (error: AxiosError): ProcessedApiError => {
  if (!error.response) {
    // Network error
    return {
      type: ApiErrorType.NETWORK_ERROR,
      message: '네트워크 연결을 확인해주세요.',
      originalError: error,
    }
  }

  const status = error.response.status
  const errorData = error.response.data as ErrorResponse

  let type: ApiErrorType
  let message: string

  switch (status) {
    case 400:
      type = ApiErrorType.VALIDATION_ERROR
      message = errorData?.message || '입력 정보를 확인해주세요.'
      break
    case 401:
      type = ApiErrorType.AUTHENTICATION_ERROR
      message = '인증이 필요합니다.'
      break
    case 403:
      type = ApiErrorType.AUTHORIZATION_ERROR
      message = '접근 권한이 없습니다.'
      break
    case 404:
      type = ApiErrorType.NOT_FOUND_ERROR
      message = '요청한 데이터를 찾을 수 없습니다.'
      break
    case 409:
      type = ApiErrorType.CONFLICT_ERROR
      message = '데이터 충돌이 발생했습니다.'
      break
    case 422:
      type = ApiErrorType.VALIDATION_ERROR
      message = errorData?.message || '입력 데이터가 올바르지 않습니다.'
      break
    case 429:
      type = ApiErrorType.RATE_LIMIT_ERROR
      message = '요청이 너무 많습니다. 잠시 후 다시 시도해주세요.'
      break
    case 500:
      type = ApiErrorType.SERVER_ERROR
      message = '서버 내부 오류가 발생했습니다.'
      break
    case 502:
      type = ApiErrorType.SERVER_ERROR
      message = '서버 연결에 문제가 있습니다.'
      break
    case 503:
      type = ApiErrorType.SERVER_ERROR
      message = '서비스를 일시적으로 사용할 수 없습니다.'
      break
    default:
      type = ApiErrorType.UNKNOWN_ERROR
      message = errorData?.message || '알 수 없는 오류가 발생했습니다.'
  }

  return {
    type,
    message,
    originalError: error,
    statusCode: status,
    details: errorData,
  }
}

// Check if error should be retried
export const shouldRetryError = (error: ProcessedApiError): boolean => {
  // Don't retry client errors (4xx)
  if (error.statusCode && error.statusCode >= 400 && error.statusCode < 500) {
    return false
  }
  
  // Don't retry network errors immediately
  if (error.type === ApiErrorType.NETWORK_ERROR) {
    return false
  }
  
  // Retry server errors (5xx)
  return true
}

// Get user-friendly error message
export const getUserFriendlyErrorMessage = (error: ProcessedApiError): string => {
  switch (error.type) {
    case ApiErrorType.NETWORK_ERROR:
      return '인터넷 연결을 확인하고 다시 시도해주세요.'
    case ApiErrorType.VALIDATION_ERROR:
      return error.message || '입력한 정보를 다시 확인해주세요.'
    case ApiErrorType.AUTHENTICATION_ERROR:
      return '로그인이 필요합니다.'
    case ApiErrorType.AUTHORIZATION_ERROR:
      return '이 기능을 사용할 권한이 없습니다.'
    case ApiErrorType.NOT_FOUND_ERROR:
      return '요청한 정보를 찾을 수 없습니다.'
    case ApiErrorType.CONFLICT_ERROR:
      return '이미 존재하는 데이터입니다.'
    case ApiErrorType.RATE_LIMIT_ERROR:
      return '너무 많은 요청을 보냈습니다. 잠시 후 다시 시도해주세요.'
    case ApiErrorType.SERVER_ERROR:
      return '서버에 문제가 발생했습니다. 잠시 후 다시 시도해주세요.'
    default:
      return error.message || '문제가 발생했습니다. 다시 시도해주세요.'
  }
}

// Error logging utility
export const logApiError = (error: ProcessedApiError, context?: string) => {
  const logData = {
    type: error.type,
    message: error.message,
    statusCode: error.statusCode,
    url: error.originalError.config?.url,
    method: error.originalError.config?.method,
    context,
    timestamp: new Date().toISOString(),
  }
  
  console.error('API Error:', logData)
  
  // In production, you might want to send this to an error tracking service
  if (import.meta.env.PROD) {
    // Example: Send to error tracking service
    // errorTrackingService.captureError(logData)
  }
}