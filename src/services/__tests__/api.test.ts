import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import axios from 'axios'

// Mock axios before importing the api module
vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => ({
      defaults: {
        baseURL: '/api/v1',
        timeout: 15000,
        headers: { 'Content-Type': 'application/json' }
      },
      interceptors: {
        request: { use: vi.fn() },
        response: { use: vi.fn() }
      }
    }))
  }
}))

const mockedAxios = vi.mocked(axios)

// Import after mocking
const { apiClient, handleApiError, apiRequest } = await import('../api')

describe('API Client', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('apiClient configuration', () => {
    it('should have correct base configuration', () => {
      expect(apiClient.defaults.baseURL).toBe('/api/v1')
      expect(apiClient.defaults.timeout).toBe(15000)
      expect(apiClient.defaults.headers['Content-Type']).toBe('application/json')
    })
  })

  describe('handleApiError', () => {
    it('should handle network errors', () => {
      const error = {
        response: undefined,
        message: 'Network Error'
      } as any

      const result = handleApiError(error)
      expect(result).toBe('네트워크 연결을 확인해주세요.')
    })

    it('should handle 400 errors', () => {
      const error = {
        response: {
          status: 400,
          data: { message: 'Bad Request' }
        }
      } as any

      const result = handleApiError(error)
      expect(result).toBe('Bad Request')
    })

    it('should handle 404 errors', () => {
      const error = {
        response: {
          status: 404,
          data: {}
        }
      } as any

      const result = handleApiError(error)
      expect(result).toBe('요청한 데이터를 찾을 수 없습니다.')
    })

    it('should handle 500 errors', () => {
      const error = {
        response: {
          status: 500,
          data: {}
        }
      } as any

      const result = handleApiError(error)
      expect(result).toBe('서버 내부 오류가 발생했습니다.')
    })
  })

  describe('apiRequest wrapper', () => {
    it('should return data on successful request', async () => {
      const mockData = { id: 1, name: 'Test' }
      const mockResponse = {
        data: {
          data: mockData,
          status: 'success'
        }
      }

      const mockRequestFn = vi.fn().mockResolvedValue(mockResponse)
      
      const result = await apiRequest(mockRequestFn)
      
      expect(result).toEqual(mockData)
      expect(mockRequestFn).toHaveBeenCalledOnce()
    })

    it('should throw error with user-friendly message on failure', async () => {
      const mockError = {
        response: {
          status: 400,
          data: { message: 'Validation failed' }
        }
      }

      const mockRequestFn = vi.fn().mockRejectedValue(mockError)
      
      await expect(apiRequest(mockRequestFn)).rejects.toThrow('Validation failed')
    })
  })
})