import React from 'react'
import { Card } from '../../types/card'
import { CardCategory, CardType, PaymentMethod, CardForm } from '../../types/common'
import Button from '../common/Button'

interface CardDetailModalProps {
  card: Card | null
  isOpen: boolean
  onClose: () => void
}

const CardDetailModal: React.FC<CardDetailModalProps> = ({
  card,
  isOpen,
  onClose
}) => {
  if (!isOpen || !card) return null

  const getCategoryLabel = (category: CardCategory) => {
    switch (category) {
      case CardCategory.KPASS:
        return 'K-Pass'
      case CardCategory.CLIMATE:
        return '기후동행카드'
      case CardCategory.CREDIT_BENEFIT:
        return '혜택카드'
      default:
        return category
    }
  }

  const getTypeLabel = (type: CardType) => {
    switch (type) {
      case CardType.CREDIT:
        return '신용카드'
      case CardType.DEBIT:
        return '체크카드'
      case CardType.PREPAID:
        return '선불카드'
      default:
        return type
    }
  }

  const getPaymentMethodLabel = (method: PaymentMethod) => {
    switch (method) {
      case PaymentMethod.PREPAID:
        return '선불'
      case PaymentMethod.POSTPAID:
        return '후불'
      case PaymentMethod.BOTH:
        return '선불/후불'
      default:
        return method
    }
  }

  const getCardFormLabel = (form: CardForm) => {
    switch (form) {
      case CardForm.PHYSICAL:
        return '실물카드'
      case CardForm.MOBILE:
        return '모바일카드'
      case CardForm.BOTH:
        return '실물/모바일'
      default:
        return form
    }
  }

  const getCategoryDescription = (category: CardCategory) => {
    switch (category) {
      case CardCategory.KPASS:
        return 'K-Pass는 전국 대중교통을 이용할 수 있는 통합 교통카드입니다. 지역 간 이동이 많은 분들에게 적합합니다.'
      case CardCategory.CLIMATE:
        return '기후동행카드는 서울시에서 제공하는 무제한 대중교통 이용권입니다. 서울 지역 대중교통을 자주 이용하시는 분들에게 적합합니다.'
      case CardCategory.CREDIT_BENEFIT:
        return '카드사에서 제공하는 교통 혜택이 포함된 신용/체크카드입니다. 교통비 할인과 함께 다양한 부가 혜택을 받을 수 있습니다.'
      default:
        return ''
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {card.name}
              </h2>
              <p className="text-gray-600 mt-1">{card.company}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Category Badge */}
            <div className="flex items-center gap-3">
              <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-blue-100 text-blue-800">
                {getCategoryLabel(card.category)}
              </span>
              {card.isRegionalVoucherCard && (
                <span className="inline-flex px-3 py-1 text-sm font-semibold rounded-full bg-green-100 text-green-800">
                  지역바우처카드
                </span>
              )}
            </div>

            {/* Category Description */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-blue-800 text-sm leading-relaxed">
                {getCategoryDescription(card.category)}
              </p>
            </div>

            {/* Card Details */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">기본 정보</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">연회비</span>
                    <span className="font-medium">
                      {card.annualFee === 0 ? (
                        <span className="text-green-600">무료</span>
                      ) : (
                        `${card.annualFee.toLocaleString()}원`
                      )}
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">사용 지역</span>
                    <span className="font-medium">{card.region}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">카드 타입</span>
                    <span className="font-medium">{getTypeLabel(card.type)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">결제 방식</span>
                    <span className="font-medium">{getPaymentMethodLabel(card.paymentMethod)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">카드 형태</span>
                    <span className="font-medium">{getCardFormLabel(card.form)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">주요 혜택</h3>
                
                {card.benefits.length > 0 ? (
                  <div className="space-y-2">
                    {card.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-700 text-sm leading-relaxed">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    등록된 혜택 정보가 없습니다.
                  </p>
                )}
              </div>
            </div>

            {/* Additional Info */}
            {card.category === CardCategory.CLIMATE && (
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">기후동행카드 특징</h4>
                <ul className="text-green-700 text-sm space-y-1">
                  <li>• 서울시 지하철, 버스 무제한 이용</li>
                  <li>• 따릉이 1시간 무제한 이용 포함</li>
                  <li>• 월 정액제 (월 65,000원)</li>
                  <li>• 환경 보호에 기여하는 친환경 교통카드</li>
                </ul>
              </div>
            )}

            {card.category === CardCategory.KPASS && (
              <div className="bg-purple-50 p-4 rounded-lg">
                <h4 className="font-semibold text-purple-800 mb-2">K-Pass 특징</h4>
                <ul className="text-purple-700 text-sm space-y-1">
                  <li>• 전국 대중교통 통합 이용 가능</li>
                  <li>• 월 15회 이상 이용 시 20% 할인</li>
                  <li>• 월 21회 이상 이용 시 30% 할인</li>
                  <li>• 지역 간 환승 할인 혜택</li>
                </ul>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row gap-3 p-6 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              닫기
            </Button>
            {card.link && (
              <Button
                variant="primary"
                onClick={() => {
                  window.open(card.link, '_blank')
                  onClose()
                }}
                className="flex-1"
              >
                카드 신청하기 →
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CardDetailModal