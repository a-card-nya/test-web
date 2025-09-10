import axios, { AxiosError, AxiosResponse } from 'axios'
import { ApiResponse, ErrorResponse } from '../types/common'

// API client configuration
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor for logging and authentication
apiClient.interceptors.request.use(
  (config) => {
    // Add timestamp for request tracking
    config.metadata = { startTime: new Date() }
    
    if (import.meta.env.DEV) {
      console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`)
    }
    
    return config
  },
  (error) => {
    console.error('❌ Request Error:', error)
    return Promise.reject(error)
  }
)

// Response interceptor for logging and error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    const duration = new Date().getTime() - response.config.metadata?.startTime?.getTime()
    
    if (import.meta.env.DEV) {
      console.log(`✅ API Response: ${response.status} ${response.config.url} (${duration}ms)`)
    }
    
    return response
  },
  (error: AxiosError) => {
    const duration = error.config?.metadata?.startTime 
      ? new Date().getTime() - error.config.metadata.startTime.getTime()
      : 0
    
    console.error(`❌ API Error: ${error.response?.status} ${error.config?.url} (${duration}ms)`, {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    })
    
    return Promise.reject(error)
  }
)

// Enhanced error handling with specific error types
export const handleApiError = (error: AxiosError): string => {
  if (!error.response) {
    // Network error
    return '네트워크 연결을 확인해주세요.'
  }

  const status = error.response.status
  const errorData = error.response.data as ErrorResponse

  switch (status) {
    case 400:
      return errorData?.message || '입력 정보를 확인해주세요.'
    case 401:
      return '인증이 필요합니다.'
    case 403:
      return '접근 권한이 없습니다.'
    case 404:
      return '요청한 데이터를 찾을 수 없습니다.'
    case 409:
      return '데이터 충돌이 발생했습니다.'
    case 422:
      return errorData?.message || '입력 데이터가 올바르지 않습니다.'
    case 429:
      return '요청이 너무 많습니다. 잠시 후 다시 시도해주세요.'
    case 500:
      return '서버 내부 오류가 발생했습니다.'
    case 502:
      return '서버 연결에 문제가 있습니다.'
    case 503:
      return '서비스를 일시적으로 사용할 수 없습니다.'
    default:
      return errorData?.message || '알 수 없는 오류가 발생했습니다.'
  }
}

// API response wrapper for consistent error handling
export const apiRequest = async <T>(
  requestFn: () => Promise<AxiosResponse<ApiResponse<T>>>
): Promise<T> => {
  try {
    const response = await requestFn()
    return response.data.data
  } catch (error) {
    const errorMessage = handleApiError(error as AxiosError)
    throw new Error(errorMessage)
  }
}

// Extend axios config type to include metadata
declare module 'axios' {
  interface AxiosRequestConfig {
    metadata?: {
      startTime: Date
    }
  }
}