import { useState } from 'react'
import { useCards } from '../hooks/useCardData'
import { Card, CardFilter } from '../types/card'
import CardComparisonTable from '../components/comparison/CardComparisonTable'
import CardDetailModal from '../components/comparison/CardDetailModal'
import FilterOptions from '../components/comparison/FilterOptions'
import ErrorMessage from '../components/common/ErrorMessage'
import Button from '../components/common/Button'

const ComparisonPage = () => {
  const [filter, setFilter] = useState<CardFilter>({})
  const [selectedCard, setSelectedCard] = useState<Card | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const { data: cards = [], isLoading, error } = useCards(filter)

  const handleCardSelect = (card: Card) => {
    setSelectedCard(card)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedCard(null)
  }

  const handleFilterChange = (newFilter: CardFilter) => {
    setFilter(newFilter)
  }

  const handleClearFilters = () => {
    setFilter({})
  }

  const getActiveFilterCount = () => {
    let count = 0
    if (filter.category && filter.category.length > 0) count++
    if (filter.region && filter.region.length > 0) count++
    if (filter.type && filter.type.length > 0) count++
    if (filter.paymentMethod && filter.paymentMethod.length > 0) count++
    if (filter.form && filter.form.length > 0) count++
    if (filter.maxAnnualFee !== undefined) count++
    return count
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          교통카드 비교
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          다양한 교통카드의 혜택과 비용을 한눈에 비교해보세요. 
          필터를 사용하여 원하는 조건의 카드만 확인할 수 있습니다.
        </p>
      </div>

      {/* Filter Toggle (Mobile) */}
      <div className="lg:hidden mb-6">
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="w-full"
        >
          필터 {getActiveFilterCount() > 0 && `(${getActiveFilterCount()})`}
          <span className="ml-2">
            {showFilters ? '▲' : '▼'}
          </span>
        </Button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
          <FilterOptions
            filter={filter}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Results Summary */}
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-gray-600">
                  총 <span className="font-semibold text-gray-900">{cards.length}개</span>의 카드가 있습니다
                </p>
                {getActiveFilterCount() > 0 && (
                  <p className="text-sm text-blue-600 mt-1">
                    {getActiveFilterCount()}개의 필터가 적용되었습니다
                  </p>
                )}
              </div>
              
              {getActiveFilterCount() > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleClearFilters}
                  className="hidden sm:block"
                >
                  모든 필터 초기화
                </Button>
              )}
            </div>
          </div>

          {/* Error State */}
          {error && (
            <div className="mb-6">
              <ErrorMessage 
                message="카드 정보를 불러오는 중 오류가 발생했습니다." 
              />
            </div>
          )}

          {/* Cards Table */}
          <CardComparisonTable
            cards={cards}
            loading={isLoading}
            onCardSelect={handleCardSelect}
          />

          {/* Empty State */}
          {!isLoading && !error && cards.length === 0 && (
            <div className="card text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                조건에 맞는 카드가 없습니다
              </h3>
              <p className="text-gray-600 mb-6">
                필터 조건을 조정하거나 초기화해보세요.
              </p>
              <Button
                variant="primary"
                onClick={handleClearFilters}
              >
                필터 초기화
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Card Detail Modal */}
      <CardDetailModal
        card={selectedCard}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default ComparisonPage