import { describe, it, expect, vi, beforeEach } from 'vitest'
import { cardService } from '../cardService'
import { apiClient } from '../api'
import { CardCategory, Region } from '../../types/common'

// Mock the API client
vi.mock('../api', () => ({
  apiClient: {
    get: vi.fn(),
  },
  apiRequest: vi.fn((requestFn) => requestFn().then((response: any) => response.data.data)),
}))

const mockedApiClient = vi.mocked(apiClient)

describe('Card Service', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getAllCards', () => {
    it('should fetch all cards without filter', async () => {
      const mockCards = [
        { id: 1, name: 'Card 1', category: CardCategory.KPASS },
        { id: 2, name: 'Card 2', category: CardCategory.CLIMATE },
      ]

      mockedApiClient.get.mockResolvedValue({
        data: { data: mockCards, status: 'success' }
      })

      const result = await cardService.getAllCards()

      expect(mockedApiClient.get).toHaveBeenCalledWith('/cards')
      expect(result).toEqual(mockCards)
    })

    it('should fetch cards with filter', async () => {
      const mockCards = [
        { id: 1, name: 'Card 1', category: CardCategory.KPASS },
      ]

      const filter = {
        category: [CardCategory.KPASS],
        region: [Region.SEOUL],
        maxAnnualFee: 50000
      }

      mockedApiClient.get.mockResolvedValue({
        data: { data: mockCards, status: 'success' }
      })

      const result = await cardService.getAllCards(filter)

      expect(mockedApiClient.get).toHaveBeenCalledWith(
        '/cards?category=KPASS&region=SEOUL&maxAnnualFee=50000'
      )
      expect(result).toEqual(mockCards)
    })
  })

  describe('getCardById', () => {
    it('should fetch card by ID', async () => {
      const mockCard = { id: 1, name: 'Card 1', category: CardCategory.KPASS }

      mockedApiClient.get.mockResolvedValue({
        data: { data: mockCard, status: 'success' }
      })

      const result = await cardService.getCardById(1)

      expect(mockedApiClient.get).toHaveBeenCalledWith('/cards/1')
      expect(result).toEqual(mockCard)
    })
  })

  describe('getMetaData', () => {
    it('should fetch metadata', async () => {
      const mockMetaData = {
        ageGroups: [{ value: 'AGE_19_34', label: '19-34세' }],
        regions: [{ value: 'SEOUL', label: '서울' }],
      }

      mockedApiClient.get.mockResolvedValue({
        data: { data: mockMetaData, status: 'success' }
      })

      const result = await cardService.getMetaData()

      expect(mockedApiClient.get).toHaveBeenCalledWith('/meta')
      expect(result).toEqual(mockMetaData)
    })
  })

  describe('searchCards', () => {
    it('should search cards by query', async () => {
      const mockCards = [
        { id: 1, name: 'K-Pass Card', category: CardCategory.KPASS },
      ]

      mockedApiClient.get.mockResolvedValue({
        data: { data: mockCards, status: 'success' }
      })

      const result = await cardService.searchCards('K-Pass')

      expect(mockedApiClient.get).toHaveBeenCalledWith('/cards/search?q=K-Pass')
      expect(result).toEqual(mockCards)
    })

    it('should encode special characters in search query', async () => {
      const mockCards = []

      mockedApiClient.get.mockResolvedValue({
        data: { data: mockCards, status: 'success' }
      })

      await cardService.searchCards('카드 & 혜택')

      expect(mockedApiClient.get).toHaveBeenCalledWith(
        '/cards/search?q=%EC%B9%B4%EB%93%9C%20%26%20%ED%98%9C%ED%83%9D'
      )
    })
  })
})