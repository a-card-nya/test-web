import { useQuery, UseQueryOptions } from '@tanstack/react-query'
import { cardService } from '../services/cardService'
import { MetaData } from '../types/card'

// Query keys for metadata
export const metaDataQueryKeys = {
  all: ['metadata'] as const,
}

// Get metadata for form options
export const useMetaData = (
  options?: Omit<UseQueryOptions<MetaData, Error>, 'queryKey' | 'queryFn'>
) => {
  return useQuery({
    queryKey: metaDataQueryKeys.all,
    queryFn: () => cardService.getMetaData(),
    staleTime: 60 * 60 * 1000, // 1 hour - metadata rarely changes
    gcTime: 24 * 60 * 60 * 1000, // 24 hours
    retry: (failureCount, error) => {
      // Metadata is critical, so retry more aggressively
      if (error.message.includes('404')) {
        return false
      }
      return failureCount < 3
    },
    refetchOnWindowFocus: false, // Don't refetch metadata on window focus
    refetchOnReconnect: true, // But do refetch on reconnect
    ...options
  })
}

// Helper hook to get specific metadata sections
export const useMetaDataSection = <K extends keyof MetaData>(
  section: K,
  options?: Omit<UseQueryOptions<MetaData[K], Error>, 'queryKey' | 'queryFn' | 'select'>
) => {
  return useQuery({
    queryKey: [...metaDataQueryKeys.all, section],
    queryFn: () => cardService.getMetaData(),
    select: (data) => data[section],
    staleTime: 60 * 60 * 1000,
    gcTime: 24 * 60 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false,
    ...options
  })
}

// Specific hooks for commonly used metadata sections
export const useAgeGroups = (options?: Parameters<typeof useMetaDataSection>[1]) => 
  useMetaDataSection('ageGroups', options)

export const useRegions = (options?: Parameters<typeof useMetaDataSection>[1]) => 
  useMetaDataSection('regions', options)

export const useCardCompanies = (options?: Parameters<typeof useMetaDataSection>[1]) => 
  useMetaDataSection('cardCompanies', options)

export const useTransportTypes = (options?: Parameters<typeof useMetaDataSection>[1]) => 
  useMetaDataSection('transportTypes', options)

export const usePaymentMethods = (options?: Parameters<typeof useMetaDataSection>[1]) => 
  useMetaDataSection('paymentMethods', options)

export const useCardForms = (options?: Parameters<typeof useMetaDataSection>[1]) => 
  useMetaDataSection('cardForms', options)

export const useSocialGroups = (options?: Parameters<typeof useMetaDataSection>[1]) => 
  useMetaDataSection('socialGroups', options)