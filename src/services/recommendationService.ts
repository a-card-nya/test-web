import { apiClient, apiRequest } from './api'
import { RecommendationRequest, RecommendationResponse, UserStatistics } from '../types/recommendation'
import { ApiResponse, Region, AgeGroup } from '../types/common'

export const recommendationService = {
  // Create new recommendation
  createRecommendation: async (request: RecommendationRequest): Promise<RecommendationResponse> => {
    return apiRequest(() => 
      apiClient.post<ApiResponse<RecommendationResponse>>('/recommendations', request)
    )
  },

  // Get recommendation by ID
  getRecommendation: async (id: string): Promise<RecommendationResponse> => {
    return apiRequest(() => 
      apiClient.get<ApiResponse<RecommendationResponse>>(`/recommendations/${id}`)
    )
  },

  // Get user statistics for comparison
  getUserStatistics: async (region: Region, ageGroup: AgeGroup): Promise<UserStatistics> => {
    return apiRequest(() => 
      apiClient.get<ApiResponse<UserStatistics>>(`/statistics?region=${region}&ageGroup=${ageGroup}`)
    )
  },

  // Get recent recommendations (for analytics)
  getRecentRecommendations: async (limit: number = 10): Promise<RecommendationResponse[]> => {
    return apiRequest(() => 
      apiClient.get<ApiResponse<RecommendationResponse[]>>(`/recommendations/recent?limit=${limit}`)
    )
  },

  // Validate recommendation request before submission
  validateRecommendationRequest: async (request: Partial<RecommendationRequest>): Promise<{ isValid: boolean; errors: string[] }> => {
    return apiRequest(() => 
      apiClient.post<ApiResponse<{ isValid: boolean; errors: string[] }>>('/recommendations/validate', request)
    )
  },

  // Get recommendation summary statistics
  getRecommendationStats: async (): Promise<{
    totalRecommendations: number
    averageSavings: number
    mostRecommendedCard: string
  }> => {
    return apiRequest(() => 
      apiClient.get<ApiResponse<{
        totalRecommendations: number
        averageSavings: number
        mostRecommendedCard: string
      }>>('/recommendations/stats')
    )
  }
}