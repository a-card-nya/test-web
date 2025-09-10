import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { cardService } from '../services/cardService'
import { Card, CardFilter } from '../types/card'
import { Region, CardCategory } from '../types/common'

// Query keys for consistent caching
export const cardQueryKeys = {
  all: ['cards'] as const,
  lists: () => [...cardQueryKeys.all, 'list'] as const,
  list: (filter?: CardFilter) => [...cardQueryKeys.lists(), filter] as const,
  details: () => [...cardQueryKeys.all, 'detail'] as const,
  detail: (id: number) => [...cardQueryKeys.details(), id] as const,
  search: (query: string) => [...cardQueryKeys.all, 'search', query] as const,
  popular: (limit: number) => [...cardQueryKeys.all, 'popular', limit] as const,
  byRegion: (region: Region) => [...cardQueryKeys.all, 'region', region] as const,
  byCategory: (category: CardCategory) => [...cardQueryKeys.all, 'category', category] as const,
}

// Get all cards with filtering
export const useCards = (
  filter?: CardFilter,
  options?: Omit<UseQueryOptions<Card[], Error>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: cardQueryKeys.list(filter),
    queryFn: () => cardService.getAllCards(filter),
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes (formerly cacheTime)
    retry: (failureCount, error) => {
      // Don't retry on 4xx errors
      if (error.message.includes('404') || error.message.includes('400')) {
        return false
      }
      return failureCount < 2
    },
    ...options
  })
}

// Get single card by ID
export const useCard = (
  id: number | undefined,
  options?: Omit<UseQueryOptions<Card, Error>, 'queryKey' | 'queryFn' | 'enabled'>
) => {
  return useQuery({
    queryKey: cardQueryKeys.detail(id!),
    queryFn: () => cardService.getCardById(id!),
    enabled: !!id,
    staleTime: 15 * 60 * 1000, // 15 minutes (card details change less frequently)
    gcTime: 60 * 60 * 1000, // 1 hour
    retry: 1,
    ...options
  })
}

// Get cards by region
export const useCardsByRegion = (
  region: Region | undefined,
  options?: Omit<UseQueryOptions<Card[], Error>, 'queryKey' | 'queryFn' | 'enabled'>
) => {
  return useQuery({
    queryKey: cardQueryKeys.byRegion(region!),
    queryFn: () => cardService.getCardsByRegion(region!),
    enabled: !!region,
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 1,
    ...options
  })
}

// Get cards by category
export const useCardsByCategory = (
  category: CardCategory | undefined,
  options?: Omit<UseQueryOptions<Card[], Error>, 'queryKey' | 'queryFn' | 'enabled'>
) => {
  return useQuery({
    queryKey: cardQueryKeys.byCategory(category!),
    queryFn: () => cardService.getCardsByCategory(category!),
    enabled: !!category,
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 1,
    ...options
  })
}

// Search cards
export const useCardSearch = (
  query: string,
  options?: Omit<UseQueryOptions<Card[], Error>, 'queryKey' | 'queryFn' | 'enabled'>
) => {
  return useQuery({
    queryKey: cardQueryKeys.search(query),
    queryFn: () => cardService.searchCards(query),
    enabled: query.length >= 2, // Only search with 2+ characters
    staleTime: 5 * 60 * 1000, // 5 minutes (search results change more frequently)
    gcTime: 15 * 60 * 1000,
    retry: 1,
    ...options
  })
}

// Get popular cards
export const usePopularCards = (
  limit: number = 10,
  options?: Omit<UseQueryOptions<Card[], Error>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: cardQueryKeys.popular(limit),
    queryFn: () => cardService.getPopularCards(limit),
    staleTime: 30 * 60 * 1000, // 30 minutes (popular cards don't change often)
    gcTime: 60 * 60 * 1000, // 1 hour
    retry: 1,
    ...options
  })
}