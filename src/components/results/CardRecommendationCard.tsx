import { RecommendedCard } from '../../types/recommendation'
import { CardCategory } from '../../types/common'
import Card from '../common/Card'
import Button from '../common/Button'

interface CardRecommendationCardProps {
  card: RecommendedCard
  rank: number
  isTopRecommendation?: boolean
}

const CardRecommendationCard = ({ 
  card, 
  rank, 
  isTopRecommendation = false 
}: CardRecommendationCardProps) => {
  const getCategoryBadgeColor = (category: CardCategory) => {
    switch (category) {
      case CardCategory.KPASS:
        return 'bg-blue-100 text-blue-800'
      case CardCategory.CLIMATE:
        return 'bg-green-100 text-green-800'
      case CardCategory.CREDIT_BENEFIT:
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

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

  const getPaymentMethodLabel = (method: string) => {
    switch (method) {
      case 'PREPAID':
        return '선불'
      case 'POSTPAID':
        return '후불'
      default:
        return method
    }
  }

  const getCardFormLabel = (form: string) => {
    switch (form) {
      case 'PHYSICAL':
        return '실물카드'
      case 'MOBILE':
        return '모바일'
      default:
        return form
    }
  }

  return (
    <Card 
      className={`relative ${isTopRecommendation ? 'ring-2 ring-primary-500 ring-opacity-50' : ''}`}
      hover={true}
    >
      {/* Rank Badge */}
      <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
        {rank}
      </div>

      {/* Top Recommendation Badge */}
      {isTopRecommendation && (
        <div className="absolute -top-2 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium">
          최고 추천
        </div>
      )}

      <div className="pt-2">
        {/* Card Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryBadgeColor(card.category)}`}>
                {getCategoryLabel(card.category)}
              </span>
              {card.isRegionalVoucherCard && (
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                  지역혜택
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">
              {card.name}
            </h3>
            <p className="text-sm text-gray-600">
              {card.company}
            </p>
          </div>
        </div>

        {/* Cost Information */}
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">월 예상 교통비</p>
              <p className="text-lg font-semibold text-gray-900">
                {card.estimatedMonthlySpending.toLocaleString()}원
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">월 절약 금액</p>
              <p className={`text-lg font-semibold ${card.savingsAmount > 0 ? 'text-green-600' : 'text-gray-500'}`}>
                {card.savingsAmount > 0 ? `${card.savingsAmount.toLocaleString()}원` : '0원'}
              </p>
            </div>
          </div>
          
          {card.annualFee > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                연회비: <span className="font-medium">{card.annualFee.toLocaleString()}원</span>
              </p>
            </div>
          )}
        </div>

        {/* Card Details */}
        <div className="space-y-3 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">결제 방식</span>
            <span className="font-medium">{getPaymentMethodLabel(card.paymentMethod)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">카드 형태</span>
            <span className="font-medium">{getCardFormLabel(card.form)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">사용 지역</span>
            <span className="font-medium">{card.region}</span>
          </div>
        </div>

        {/* Benefits */}
        {card.benefits && card.benefits.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-900 mb-2">주요 혜택</h4>
            <div className="space-y-1">
              {card.benefits.slice(0, 3).map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-primary-500 mr-2 mt-1">•</span>
                  <span className="text-sm text-gray-700">{benefit}</span>
                </div>
              ))}
              {card.benefits.length > 3 && (
                <p className="text-xs text-gray-500 ml-4">
                  외 {card.benefits.length - 3}개 혜택
                </p>
              )}
            </div>
          </div>
        )}

        {/* Recommendation Reason */}
        {card.recommendationReason && (
          <div className="bg-blue-50 rounded-lg p-3 mb-4">
            <h4 className="text-sm font-medium text-blue-900 mb-1">추천 이유</h4>
            <p className="text-sm text-blue-800">{card.recommendationReason}</p>
          </div>
        )}

        {/* Action Button */}
        <div className="flex gap-2">
          <Button
            variant="primary"
            size="sm"
            fullWidth
            onClick={() => window.open(card.link, '_blank')}
          >
            카드 신청하기
          </Button>
        </div>
      </div>
    </Card>
  )
}

export default CardRecommendationCard