import { AgeGroup, Region, TransportType, CardType, PaymentMethod, CardForm, SocialGroup } from '../../types/common'

export interface ValidationRules {
  ageGroup: {
    required: string
  }
  region: {
    required: string
  }
  mainTransport: {
    required: string
    validate: (value: TransportType[]) => string | boolean
  }
  averageRidesPerWeek: {
    required: string
    min: {
      value: number
      message: string
    }
    max: {
      value: number
      message: string
    }
  }
  preferredCardCompanies: {
    required: string
  }
  preferredCardTypes: {
    required: string
  }
  annualFeeLimit: {
    required: string
    min: {
      value: number
      message: string
    }
  }
  preferredPaymentMethod: {
    required: string
  }
  preferredCardForm: {
    required: string
  }
  socialGroup: {
    required: string
  }
}

export const validationRules: ValidationRules = {
  ageGroup: {
    required: '연령대를 선택해주세요'
  },
  region: {
    required: '활동 지역을 선택해주세요'
  },
  mainTransport: {
    required: '주요 교통수단을 선택해주세요',
    validate: (value: TransportType[]) => {
      if (!value || value.length === 0) {
        return '최소 1개의 교통수단을 선택해주세요'
      }
      if (value.length > 3) {
        return '최대 3개까지 선택 가능합니다'
      }
      return true
    }
  },
  averageRidesPerWeek: {
    required: '주간 평균 이용 횟수를 입력해주세요',
    min: {
      value: 1,
      message: '최소 1회 이상 입력해주세요'
    },
    max: {
      value: 50,
      message: '주간 최대 50회까지 입력 가능합니다'
    }
  },
  preferredCardCompanies: {
    required: '선호 카드사를 선택해주세요'
  },
  preferredCardTypes: {
    required: '선호 카드 타입을 선택해주세요'
  },
  annualFeeLimit: {
    required: '연회비 한도를 입력해주세요',
    min: {
      value: 0,
      message: '0원 이상 입력해주세요'
    }
  },
  preferredPaymentMethod: {
    required: '선호 결제 방식을 선택해주세요'
  },
  preferredCardForm: {
    required: '선호 카드 형태를 선택해주세요'
  },
  socialGroup: {
    required: '해당 사항을 선택해주세요'
  }
}

// Helper functions for validation
export const validateTransportSelection = (value: TransportType[]): string | boolean => {
  return validationRules.mainTransport.validate(value)
}

export const validateRidesPerWeek = (value: number): string | boolean => {
  if (value < validationRules.averageRidesPerWeek.min.value) {
    return validationRules.averageRidesPerWeek.min.message
  }
  if (value > validationRules.averageRidesPerWeek.max.value) {
    return validationRules.averageRidesPerWeek.max.message
  }
  return true
}

export const validateAnnualFeeLimit = (value: number): string | boolean => {
  if (value < validationRules.annualFeeLimit.min.value) {
    return validationRules.annualFeeLimit.min.message
  }
  return true
}