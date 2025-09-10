import { CardCategory, CardType, PaymentMethod, CardForm, Region } from './common'

// Card Types
export interface Card {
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
}

export interface CardComparisonData extends Card {
  monthlySpending?: number
  savingsAmount?: number
  isRecommended?: boolean
}

// Metadata Types
export interface MetaData {
  ageGroups: { value: string; label: string }[]
  regions: { value: string; label: string }[]
  cardCompanies: { value: string; label: string }[]
  cardTypes: { value: string; label: string }[]
  transportTypes: { value: string; label: string }[]
  paymentMethods: { value: string; label: string }[]
  cardForms: { value: string; label: string }[]
  socialGroups: { value: string; label: string }[]
}

// Filter Types
export interface CardFilter {
  category?: CardCategory[]
  region?: Region[]
  company?: string[]
  type?: CardType[]
  maxAnnualFee?: number
  paymentMethod?: PaymentMethod[]
  form?: CardForm[]
}