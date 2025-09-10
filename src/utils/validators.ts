import { AgeGroup, Region, TransportType, CardType, PaymentMethod, CardForm, SocialGroup } from '../types/common'

// Form validation utilities
export const validateAgeGroup = (value: string): boolean => {
  return Object.values(AgeGroup).includes(value as AgeGroup)
}

export const validateRegion = (value: string): boolean => {
  return Object.values(Region).includes(value as Region)
}

export const validateTransportTypes = (values: string[]): boolean => {
  return values.length > 0 && values.every(value => 
    Object.values(TransportType).includes(value as TransportType)
  )
}

export const validateRidesPerWeek = (value: number): boolean => {
  return value > 0 && value <= 50 // Reasonable upper limit
}

export const validateAnnualFeeLimit = (value: number): boolean => {
  return value >= 0 && value <= 1000000 // Up to 1 million KRW
}

export const validateCardTypes = (values: string[]): boolean => {
  return values.length > 0 && values.every(value => 
    Object.values(CardType).includes(value as CardType)
  )
}

export const validatePaymentMethod = (value: string): boolean => {
  return Object.values(PaymentMethod).includes(value as PaymentMethod)
}

export const validateCardForm = (value: string): boolean => {
  return Object.values(CardForm).includes(value as CardForm)
}

export const validateSocialGroup = (value: string): boolean => {
  return Object.values(SocialGroup).includes(value as SocialGroup)
}

// Error message generators
export const getValidationErrorMessage = (field: string, value: any): string => {
  switch (field) {
    case 'ageGroup':
      return '연령대를 선택해주세요.'
    case 'region':
      return '활동 지역을 선택해주세요.'
    case 'mainTransport':
      return '주요 교통수단을 하나 이상 선택해주세요.'
    case 'averageRidesPerWeek':
      return '주간 평균 이용 횟수를 올바르게 입력해주세요. (1-50회)'
    case 'annualFeeLimit':
      return '연회비 한도를 올바르게 입력해주세요. (0-1,000,000원)'
    case 'preferredCardTypes':
      return '선호하는 카드 타입을 하나 이상 선택해주세요.'
    case 'preferredPaymentMethod':
      return '결제 방식을 선택해주세요.'
    case 'preferredCardForm':
      return '카드 형태를 선택해주세요.'
    case 'socialGroup':
      return '해당 사항을 선택해주세요.'
    default:
      return '입력값을 확인해주세요.'
  }
}