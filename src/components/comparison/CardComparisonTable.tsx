import React, { useState, useMemo } from 'react'
import { Card, CardFilter } from '../../types/card'
import { CardCategory, CardType, PaymentMethod, CardForm } from '../../types/common'
import Button from '../common/Button'
import LoadingSpinner from '../common/LoadingSpinner'

interface CardComparisonTableProps {
  cards: Card[]
  loading?: boolean
  onCardSelect?: (card: Card) => void
}

const CardComparisonTable: React.FC<CardComparisonTableProps> = ({
  cards,
  loading = false,
  onCardSelect
}) => {
  const [sortBy, setSortBy] = useState<'name' | 'annualFee' | 'company'>('name')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  // Sort cards based on current sort settings
  const sortedCards = useMemo(() => {
    return [...cards].sort((a, b) => {
      let aValue: string | number
      let bValue: string | number

      switch (sortBy) {
        case 'annualFee':
          aValue = a.annualFee
          bValue = b.annualFee
          break
        case 'company':
          aValue = a.company
          bValue = b.company
          break
        default:
          aValue = a.name
          bValue = b.name
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortOrder === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue)
      }

      return sortOrder === 'asc' 
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number)
    })
  }, [cards, sortBy, sortOrder])

  const handleSort = (column: 'name' | 'annualFee' | 'company') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortOrder('asc')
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

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner message="카드 정보를 불러오는 중..." />
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <div className="card text-center py-12">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          조건에 맞는 카드가 없습니다
        </h3>
        <p className="text-gray-600">
          필터 조건을 조정해보세요.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Mobile Card List */}
      <div className="block lg:hidden space-y-4">
        {sortedCards.map((card) => (
          <div key={card.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-1">
                  {card.name}
                </h3>
                <p className="text-gray-600 text-sm">{card.company}</p>
              </div>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {getCategoryLabel(card.category)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm mb-4">
              <div>
                <span className="text-gray-500">연회비:</span>
                <span className="ml-1 font-medium">
                  {card.annualFee === 0 ? '무료' : `${card.annualFee.toLocaleString()}원`}
                </span>
              </div>
              <div>
                <span className="text-gray-500">지역:</span>
                <span className="ml-1">{card.region}</span>
              </div>
              <div>
                <span className="text-gray-500">카드타입:</span>
                <span className="ml-1">{getTypeLabel(card.type)}</span>
              </div>
              <div>
                <span className="text-gray-500">결제방식:</span>
                <span className="ml-1">{getPaymentMethodLabel(card.paymentMethod)}</span>
              </div>
            </div>

            {card.benefits.length > 0 && (
              <div className="mb-4">
                <p className="text-gray-500 text-sm mb-2">주요 혜택:</p>
                <div className="flex flex-wrap gap-1">
                  {card.benefits.slice(0, 3).map((benefit, index) => (
                    <span 
                      key={index}
                      className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded"
                    >
                      {benefit}
                    </span>
                  ))}
                  {card.benefits.length > 3 && (
                    <span className="text-xs text-gray-500">
                      +{card.benefits.length - 3}개 더
                    </span>
                  )}
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onCardSelect?.(card)}
                className="flex-1"
              >
                상세보기
              </Button>
              {card.link && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => window.open(card.link, '_blank')}
                  className="flex-1"
                >
                  신청하기
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block">
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center">
                      카드명
                      {sortBy === 'name' && (
                        <span className="ml-1">
                          {sortOrder === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('company')}
                  >
                    <div className="flex items-center">
                      카드사
                      {sortBy === 'company' && (
                        <span className="ml-1">
                          {sortOrder === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    카테고리
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort('annualFee')}
                  >
                    <div className="flex items-center">
                      연회비
                      {sortBy === 'annualFee' && (
                        <span className="ml-1">
                          {sortOrder === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    지역
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    카드타입
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    결제방식
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    카드형태
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    액션
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedCards.map((card) => (
                  <tr key={card.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {card.name}
                        </div>
                        {card.benefits.length > 0 && (
                          <div className="text-xs text-gray-500 mt-1">
                            {card.benefits.slice(0, 2).join(', ')}
                            {card.benefits.length > 2 && '...'}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {card.company}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                        {getCategoryLabel(card.category)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {card.annualFee === 0 ? (
                        <span className="text-green-600 font-medium">무료</span>
                      ) : (
                        `${card.annualFee.toLocaleString()}원`
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {card.region}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {getTypeLabel(card.type)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {getPaymentMethodLabel(card.paymentMethod)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {getCardFormLabel(card.form)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onCardSelect?.(card)}
                      >
                        상세보기
                      </Button>
                      {card.link && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => window.open(card.link, '_blank')}
                        >
                          신청
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CardComparisonTable