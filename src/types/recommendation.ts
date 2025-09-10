import { AgeGroup, Region, TransportType, CardType, PaymentMethod, CardForm, SocialGroup, CardCategory } from './common'

// Recommendation Request Types
export interface RecommendationRequest {
  ageGroup: AgeGroup
  region: Region
  useClimateLine: boolean
  useBusanVoucher?: boolean
  mainTransport: TransportType[]
  averageRidesPerWeek: number
  preferredCardCompanies: string[]
  preferredCardTypes: CardType[]
  annualFeeLimit: number
  preferredPaymentMethod: PaymentMethod
  preferredCardForm: CardForm
  socialGroup: SocialGroup
}

// Recommendation Response Types
export interface RecommendationResponse {
  recommendationId: number
  region: string
  ageGroup: string
  averageMonthlySpending: number
  recommendedCards: RecommendedCard[]
  userStatistics: UserStatistics
}

export interface RecommendedCard {
  id: number
  name: string
  company: string
  category: CardCategory
  region: string
  type: CardType
  annualFee: number
  isRegionalVoucherCard: boolean
  paymentMethod: PaymentMethod
  form: CardForm
  benefits: string[]
  link: string
  score: number
  estimatedMonthlySpending: number
  savingsAmount: number
  recommendationReason: string
}

export interface UserStatistics {
  userMonthlySpending: number
  averageByAge: number
  averageByRegion: number
  percentileRank: number
}

// Form Step Types
export interface PatternInputData {
  ageGroup: AgeGroup
  region: Region
  useClimateLine: boolean
  useBusanVoucher?: boolean
  mainTransport: TransportType[]
  averageRidesPerWeek: number
}

export interface PreferenceInputData {
  preferredCardCompanies: string[]
  preferredCardTypes: CardType[]
  annualFeeLimit: number
  preferredPaymentMethod: PaymentMethod
  preferredCardForm: CardForm
  socialGroup: SocialGroup
}