// Export all services for easy importing
export { apiClient, handleApiError, apiRequest } from './api'
export { cardService } from './cardService'
export { recommendationService } from './recommendationService'

// Export service types
export type { Card, MetaData, CardFilter } from '../types/card'
export type { 
  RecommendationRequest, 
  RecommendationResponse, 
  RecommendedCard,
  UserStatistics 
} from '../types/recommendation'
export type { ApiResponse, ErrorResponse } from '../types/common'