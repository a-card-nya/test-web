import { useMutation, useQuery, useQueryClient, UseMutationOptions, UseQueryOptions } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { recommendationService } from '../services/recommendationService'
import { RecommendationRequest, RecommendationResponse, UserStatistics } from '../types/recommendation'
import { Region, AgeGroup } from '../types/common'
import { processApiError, getUserFriendlyErrorMessage, ApiErrorType } from '../utils/apiErrorHandler'

// Query keys for recommendations
export const recommendationQueryKeys = {
  all: ['recommendations'] as const,
  lists: () => [...recommendationQueryKeys.all, 'list'] as const,
  list: (filters: any) => [...recommendationQueryKeys.lists(), filters] as const,
  details: () => [...recommendationQueryKeys.all, 'detail'] as const,
  detail: (id: string) => [...recommendationQueryKeys.details(), id] as const,
  statistics: () => [...recommendationQueryKeys.all, 'statistics'] as const,
  userStats: (region: Region, ageGroup: AgeGroup) => [...recommendationQueryKeys.statistics(), region, ageGroup] as const,
  recent: (limit: number) => [...recommendationQueryKeys.all, 'recent', limit] as const,
  stats: () => [...recommendationQueryKeys.all, 'stats'] as const,
}

// Create new recommendation
export const useCreateRecommendation = (
  options?: Omit<UseMutationOptions<RecommendationResponse, Error, RecommendationRequest>, 'mutationFn'>
) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (request: RecommendationRequest) => 
      recommendationService.createRecommendation(request),
    onSuccess: (data) => {
      // Cache the new recommendation
      queryClient.setQueryData(
        recommendationQueryKeys.detail(data.recommendationId.toString()),
        data
      )
      
      // Invalidate recent recommendations to include the new one
      queryClient.invalidateQueries({
        queryKey: recommendationQueryKeys.recent(10)
      })
      
      // Invalidate stats
      queryClient.invalidateQueries({
        queryKey: recommendationQueryKeys.stats()
      })
    },
    onError: (error) => {
      const processedError = processApiError(error as AxiosError)
      const friendlyMessage = getUserFriendlyErrorMessage(processedError)
      
      console.error('Failed to create recommendation:', {
        originalError: error,
        processedError,
        friendlyMessage
      })
      
      // You could show a toast notification here
      // toast.error(friendlyMessage)
    },
    retry: (failureCount, error) => {
      const processedError = processApiError(error as AxiosError)
      
      // Don't retry validation errors
      if (processedError.type === ApiErrorType.VALIDATION_ERROR) {
        return false
      }
      
      // Don't retry authentication/authorization errors
      if (processedError.type === ApiErrorType.AUTHENTICATION_ERROR || 
          processedError.type === ApiErrorType.AUTHORIZATION_ERROR) {
        return false
      }
      
      // Retry network and server errors up to 2 times
      return failureCount < 2
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    ...options
  })
}

// Get recommendation by ID
export const useRecommendation = (
  id: string | undefined,
  options?: Omit<UseQueryOptions<RecommendationResponse, Error>, 'queryKey' | 'queryFn' | 'enabled'>
) => {
  return useQuery({
    queryKey: recommendationQueryKeys.detail(id!),
    queryFn: () => recommendationService.getRecommendation(id!),
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
    retry: (failureCount, error) => {
      const processedError = processApiError(error as AxiosError)
      
      // Don't retry on 404 errors (recommendation not found)
      if (processedError.type === ApiErrorType.NOT_FOUND_ERROR) {
        return false
      }
      
      // Don't retry validation errors
      if (processedError.type === ApiErrorType.VALIDATION_ERROR) {
        return false
      }
      
      // Retry network and server errors
      return failureCount < 2
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
    ...options
  })
}

// Get user statistics for comparison
export const useUserStatistics = (
  region: Region | undefined,
  ageGroup: AgeGroup | undefined,
  options?: Omit<UseQueryOptions<UserStatistics, Error>, 'queryKey' | 'queryFn' | 'enabled'>
) => {
  return useQuery({
    queryKey: recommendationQueryKeys.userStats(region!, ageGroup!),
    queryFn: () => recommendationService.getUserStatistics(region!, ageGroup!),
    enabled: !!region && !!ageGroup,
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 2 * 60 * 60 * 1000, // 2 hours
    retry: 1,
    ...options
  })
}

// Get recent recommendations
export const useRecentRecommendations = (
  limit: number = 10,
  options?: Omit<UseQueryOptions<RecommendationResponse[], Error>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: recommendationQueryKeys.recent(limit),
    queryFn: () => recommendationService.getRecentRecommendations(limit),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 30 * 60 * 1000,
    retry: 1,
    ...options
  })
}

// Validate recommendation request
export const useValidateRecommendation = (
  options?: Omit<UseMutationOptions<{ isValid: boolean; errors: string[] }, Error, Partial<RecommendationRequest>>, 'mutationFn'>
) => {
  return useMutation({
    mutationFn: (request: Partial<RecommendationRequest>) => 
      recommendationService.validateRecommendationRequest(request),
    ...options
  })
}

// Get recommendation statistics
export const useRecommendationStats = (
  options?: Omit<UseQueryOptions<{
    totalRecommendations: number
    averageSavings: number
    mostRecommendedCard: string
  }, Error>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: recommendationQueryKeys.stats(),
    queryFn: () => recommendationService.getRecommendationStats(),
    staleTime: 60 * 60 * 1000, // 1 hour
    gcTime: 4 * 60 * 60 * 1000, // 4 hours
    retry: 1,
    refetchOnWindowFocus: false,
    ...options
  })
}