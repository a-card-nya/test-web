import React from 'react'
import { useFormContext } from 'react-hook-form'
import { RecommendationRequest } from '../../types/recommendation'
import { AgeGroup, Region, TransportType, CardType, PaymentMethod, CardForm, SocialGroup } from '../../types/common'

const FormSummaryStep: React.FC = () => {
  const { getValues } = useFormContext<RecommendationRequest>()
  const formData = getValues()

  const getAgeGroupLabel = (ageGroup: AgeGroup) => {
    const labels = {
      [AgeGroup.AGE_19_34]: '19-34세 (청년)',
      [AgeGroup.AGE_35_39]: '35-39세',
      [AgeGroup.AGE_40_64]: '40-64세',
      [AgeGroup.AGE_65_PLUS]: '65세 이상 (경로)'
    }
    return labels[ageGroup] || ageGroup
  }

  const getRegionLabel = (region: Region) => {
    const labels = {
      [Region.SEOUL]: '서울특별시',
      [Region.BUSAN]: '부산광역시',
      [Region.DAEGU]: '대구광역시',
      [Region.INCHEON]: '인천광역시',
      [Region.GWANGJU]: '광주광역시',
      [Region.DAEJEON]: '대전광역시',
      [Region.ULSAN]: '울산광역시',
      [Region.SEJONG]: '세종특별자치시',
      [Region.GYEONGGI]: '경기도',
      [Region.GANGWON]: '강원도',
      [Region.CHUNGBUK]: '충청북도',
      [Region.CHUNGNAM]: '충청남도',
      [Region.JEONBUK]: '전라북도',
      [Region.JEONNAM]: '전라남도',
      [Region.GYEONGBUK]: '경상북도',
      [Region.GYEONGNAM]: '경상남도',
      [Region.JEJU]: '제주특별자치도'
    }
    return labels[region] || region
  }

  const getTransportTypeLabels = (transportTypes: TransportType[]) => {
    const labels = {
      [TransportType.SUBWAY]: '지하철/전철',
      [TransportType.BUS]: '버스',
      [TransportType.BIKE]: '공공자전거',
      [TransportType.AIRPORT_BUS]: '공항버스'
    }
    return transportTypes.map(type => labels[type] || type).join(', ')
  }

  const getCardTypeLabels = (cardTypes: CardType[]) => {
    const labels = {
      [CardType.CREDIT]: '신용카드',
      [CardType.DEBIT]: '체크카드',
      [CardType.PREPAID]: '선불카드'
    }
    return cardTypes.map(type => labels[type] || type).join(', ')
  }

  const getPaymentMethodLabel = (paymentMethod: PaymentMethod) => {
    const labels = {
      [PaymentMethod.PREPAID]: '선불 (충전식)',
      [PaymentMethod.POSTPAID]: '후불 (정기결제)',
      [PaymentMethod.BOTH]: '선불/후불 모두 가능'
    }
    return labels[paymentMethod] || paymentMethod
  }

  const getCardFormLabel = (cardForm: CardForm) => {
    const labels = {
      [CardForm.PHYSICAL]: '실물카드',
      [CardForm.MOBILE]: '모바일카드',
      [CardForm.BOTH]: '실물/모바일 모두'
    }
    return labels[cardForm] || cardForm
  }

  const getSocialGroupLabel = (socialGroup: SocialGroup) => {
    const labels = {
      [SocialGroup.GENERAL]: '일반',
      [SocialGroup.YOUTH]: '청년 (만 19-34세)',
      [SocialGroup.MULTI_CHILD]: '다자녀 가정',
      [SocialGroup.LOW_INCOME]: '저소득층'
    }
    return labels[socialGroup] || socialGroup
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR').format(amount) + '원'
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          입력 정보 확인
        </h3>
        <p className="text-sm text-gray-600">
          입력하신 정보를 확인하고 추천을 받아보세요
        </p>
      </div>

      {/* Pattern Information */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">교통 이용 패턴</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">연령대:</span>
            <span className="font-medium">{getAgeGroupLabel(formData.ageGroup)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">활동 지역:</span>
            <span className="font-medium">{getRegionLabel(formData.region)}</span>
          </div>
          {formData.useClimateLine && (
            <div className="flex justify-between">
              <span className="text-gray-600">기후동행카드:</span>
              <span className="font-medium text-green-600">이용 의향 있음</span>
            </div>
          )}
          {formData.useBusanVoucher && (
            <div className="flex justify-between">
              <span className="text-gray-600">부산 교통카드 바우처:</span>
              <span className="font-medium text-green-600">이용 의향 있음</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-gray-600">주요 교통수단:</span>
            <span className="font-medium">{getTransportTypeLabels(formData.mainTransport)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">주간 평균 이용 횟수:</span>
            <span className="font-medium">{formData.averageRidesPerWeek}회</span>
          </div>
        </div>
      </div>

      {/* Preference Information */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-sm font-semibold text-gray-900 mb-3">카드 선호도</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">선호 카드사:</span>
            <span className="font-medium">{formData.preferredCardCompanies.join(', ')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">선호 카드 타입:</span>
            <span className="font-medium">{getCardTypeLabels(formData.preferredCardTypes)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">연회비 한도:</span>
            <span className="font-medium">{formatCurrency(formData.annualFeeLimit)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">선호 결제 방식:</span>
            <span className="font-medium">{getPaymentMethodLabel(formData.preferredPaymentMethod)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">선호 카드 형태:</span>
            <span className="font-medium">{getCardFormLabel(formData.preferredCardForm)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">해당 사항:</span>
            <span className="font-medium">{getSocialGroupLabel(formData.socialGroup)}</span>
          </div>
        </div>
      </div>

      {/* Confirmation Message */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="text-blue-600 text-lg">🎯</div>
          <div>
            <h4 className="text-sm font-medium text-blue-900 mb-1">
              추천 준비 완료
            </h4>
            <p className="text-xs text-blue-800">
              입력하신 정보를 바탕으로 가장 적합한 교통카드를 추천해드립니다. 
              '추천받기' 버튼을 클릭하시면 개인 맞춤 추천 결과를 확인할 수 있습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FormSummaryStep