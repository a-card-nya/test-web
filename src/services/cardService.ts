import { apiClient, apiRequest } from './api'
import { Card, MetaData, CardFilter } from '../types/card'
import { ApiResponse, Region, CardCategory } from '../types/common'

export const cardService = {
  // Get all cards with optional filtering
  getAllCards: async (filter?: CardFilter): Promise<Card[]> => {
    return apiRequest(() => {
      const params = new URLSearchParams()
      
      if (filter) {
        if (filter.category?.length) {
          params.append('category', filter.category.join(','))
        }
        if (filter.region?.length) {
          params.append('region', filter.region.join(','))
        }
        if (filter.company?.length) {
          params.append('company', filter.company.join(','))
        }
        if (filter.type?.length) {
          params.append('type', filter.type.join(','))
        }
        if (filter.maxAnnualFee !== undefined) {
          params.append('maxAnnualFee', filter.maxAnnualFee.toString())
        }
        if (filter.paymentMethod?.length) {
          params.append('paymentMethod', filter.paymentMethod.join(','))
        }
        if (filter.form?.length) {
          params.append('form', filter.form.join(','))
        }
      }

      const queryString = params.toString()
      const url = queryString ? `/cards?${queryString}` : '/cards'
      
      return apiClient.get<ApiResponse<Card[]>>(url)
    })
  },

  // Get card by ID
  getCardById: async (id: number): Promise<Card> => {
    return apiRequest(() => 
      apiClient.get<ApiResponse<Card>>(`/cards/${id}`)
    )
  },

  // Get cards by region
  getCardsByRegion: async (region: Region): Promise<Card[]> => {
    return apiRequest(() => 
      apiClient.get<ApiResponse<Card[]>>(`/cards?region=${region}`)
    )
  },

  // Get cards by category
  getCardsByCategory: async (category: CardCategory): Promise<Card[]> => {
    return apiRequest(() => 
      apiClient.get<ApiResponse<Card[]>>(`/cards?category=${category}`)
    )
  },

  // Get metadata for form options
  getMetaData: async (): Promise<MetaData> => {
    return apiRequest(() => 
      apiClient.get<ApiResponse<MetaData>>('/meta')
    )
  },

  // Search cards by name or company
  searchCards: async (query: string): Promise<Card[]> => {
    return apiRequest(() => 
      apiClient.get<ApiResponse<Card[]>>(`/cards/search?q=${encodeURIComponent(query)}`)
    )
  },

  // Get popular cards (most recommended)
  getPopularCards: async (limit: number = 10): Promise<Card[]> => {
    return apiRequest(() => 
      apiClient.get<ApiResponse<Card[]>>(`/cards/popular?limit=${limit}`)
    )
  }
}