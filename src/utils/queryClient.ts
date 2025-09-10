import { QueryClient, MutationCache, QueryCache } from '@tanstack/react-query'
import { handleApiError } from '../services/api'

// Create a custom error handler for queries
const queryErrorHandler = (error: unknown) => {
  console.error('Query error:', error)
  
  // You can add global error handling here
  // For example, show a toast notification or redirect to error page
  if (error instanceof Error) {
    const errorMessage = handleApiError(error as any)
    console.error('Processed error message:', errorMessage)
  }
}

// Create a custom error handler for mutations
const mutationErrorHandler = (error: unknown) => {
  console.error('Mutation error:', error)
  
  // You can add global mutation error handling here
  if (error instanceof Error) {
    const errorMessage = handleApiError(error as any)
    console.error('Processed mutation error message:', errorMessage)
  }
}

// Create QueryClient with enhanced configuration
export const createQueryClient = () => {
  return new QueryClient({
    queryCache: new QueryCache({
      onError: queryErrorHandler,
    }),
    mutationCache: new MutationCache({
      onError: mutationErrorHandler,
    }),
    defaultOptions: {
      queries: {
        // Global query defaults
        retry: (failureCount, error) => {
          // Don't retry on 4xx errors
          if (error instanceof Error && (
            error.message.includes('400') ||
            error.message.includes('401') ||
            error.message.includes('403') ||
            error.message.includes('404')
          )) {
            return false
          }
          return failureCount < 2
        },
        refetchOnWindowFocus: false,
        refetchOnReconnect: true,
        staleTime: 5 * 60 * 1000, // 5 minutes default
        gcTime: 10 * 60 * 1000, // 10 minutes default
        networkMode: 'online', // Only run queries when online
      },
      mutations: {
        // Global mutation defaults
        retry: (failureCount, error) => {
          // Don't retry on client errors
          if (error instanceof Error && (
            error.message.includes('400') ||
            error.message.includes('401') ||
            error.message.includes('403') ||
            error.message.includes('404') ||
            error.message.includes('409') ||
            error.message.includes('422')
          )) {
            return false
          }
          return failureCount < 1
        },
        networkMode: 'online',
      },
    },
  })
}

// Query key factory for consistent key generation
export const queryKeyFactory = {
  // Cards
  cards: {
    all: ['cards'] as const,
    lists: () => [...queryKeyFactory.cards.all, 'list'] as const,
    list: (filters?: any) => [...queryKeyFactory.cards.lists(), filters] as const,
    details: () => [...queryKeyFactory.cards.all, 'detail'] as const,
    detail: (id: number) => [...queryKeyFactory.cards.details(), id] as const,
  },
  
  // Recommendations
  recommendations: {
    all: ['recommendations'] as const,
    lists: () => [...queryKeyFactory.recommendations.all, 'list'] as const,
    list: (filters?: any) => [...queryKeyFactory.recommendations.lists(), filters] as const,
    details: () => [...queryKeyFactory.recommendations.all, 'detail'] as const,
    detail: (id: string) => [...queryKeyFactory.recommendations.details(), id] as const,
  },
  
  // Metadata
  metadata: {
    all: ['metadata'] as const,
    section: (section: string) => [...queryKeyFactory.metadata.all, section] as const,
  },
}

// Utility functions for cache management
export const cacheUtils = {
  // Invalidate all queries for a specific entity
  invalidateEntity: (queryClient: QueryClient, entity: keyof typeof queryKeyFactory) => {
    return queryClient.invalidateQueries({
      queryKey: queryKeyFactory[entity].all
    })
  },
  
  // Remove all queries for a specific entity
  removeEntity: (queryClient: QueryClient, entity: keyof typeof queryKeyFactory) => {
    return queryClient.removeQueries({
      queryKey: queryKeyFactory[entity].all
    })
  },
  
  // Prefetch a query
  prefetchQuery: async (
    queryClient: QueryClient, 
    queryKey: any[], 
    queryFn: () => Promise<any>,
    staleTime?: number
  ) => {
    return queryClient.prefetchQuery({
      queryKey,
      queryFn,
      staleTime: staleTime || 5 * 60 * 1000,
    })
  },
}