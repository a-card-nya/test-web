import React, { useState } from 'react'
import { 
  useCards, 
  useMetaData, 
  useCreateRecommendation,
  useCardSearch 
} from '../../hooks'
import { CardCategory, Region, AgeGroup, TransportType, CardType, PaymentMethod, CardForm, SocialGroup } from '../../types/common'
import { RecommendationRequest } from '../../types/recommendation'

/**
 * Example component demonstrating API service usage with React Query
 * This component shows how to:
 * - Fetch data with loading and error states
 * - Use mutations for creating data
 * - Handle form submissions
 * - Search functionality
 */
export const ApiUsageExample: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [filter, setFilter] = useState({
    category: [CardCategory.KPASS],
    region: [Region.SEOUL]
  })

  // Fetch cards with filter
  const { 
    data: cards, 
    isLoading: cardsLoading, 
    error: cardsError,
    refetch: refetchCards 
  } = useCards(filter)

  // Fetch metadata for form options
  const { 
    data: metadata, 
    isLoading: metadataLoading 
  } = useMetaData()

  // Search cards
  const { 
    data: searchResults, 
    isLoading: searchLoading 
  } = useCardSearch(searchQuery, {
    enabled: searchQuery.length >= 2
  })

  // Create recommendation mutation
  const { 
    mutate: createRecommendation, 
    isPending: isCreating,
    error: createError,
    data: recommendationResult
  } = useCreateRecommendation({
    onSuccess: (data) => {
      console.log('Recommendation created:', data)
      alert(`추천이 완료되었습니다! ID: ${data.recommendationId}`)
    },
    onError: (error) => {
      console.error('Failed to create recommendation:', error)
      alert(`추천 생성 실패: ${error.message}`)
    }
  })

  // Handle recommendation form submission
  const handleCreateRecommendation = () => {
    const request: RecommendationRequest = {
      ageGroup: AgeGroup.AGE_19_34,
      region: Region.SEOUL,
      useClimateLine: true,
      mainTransport: [TransportType.SUBWAY, TransportType.BUS],
      averageRidesPerWeek: 10,
      preferredCardCompanies: ['신한카드', '삼성카드'],
      preferredCardTypes: [CardType.CREDIT],
      annualFeeLimit: 50000,
      preferredPaymentMethod: PaymentMethod.POSTPAID,
      preferredCardForm: CardForm.BOTH,
      socialGroup: SocialGroup.GENERAL
    }

    createRecommendation(request)
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">API Usage Examples</h1>

      {/* Cards Section */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Cards List</h2>
        
        {/* Filter Controls */}
        <div className="mb-4 p-4 bg-gray-50 rounded">
          <h3 className="font-medium mb-2">Filters</h3>
          <div className="flex gap-4">
            <select 
              value={filter.category[0]} 
              onChange={(e) => setFilter({
                ...filter, 
                category: [e.target.value as CardCategory]
              })}
              className="border rounded px-2 py-1"
            >
              <option value={CardCategory.KPASS}>K-Pass</option>
              <option value={CardCategory.CLIMATE}>기후동행카드</option>
              <option value={CardCategory.CREDIT_BENEFIT}>혜택카드</option>
            </select>
            
            <select 
              value={filter.region[0]} 
              onChange={(e) => setFilter({
                ...filter, 
                region: [e.target.value as Region]
              })}
              className="border rounded px-2 py-1"
            >
              <option value={Region.SEOUL}>서울</option>
              <option value={Region.BUSAN}>부산</option>
              <option value={Region.DAEGU}>대구</option>
            </select>
            
            <button 
              onClick={() => refetchCards()}
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              새로고침
            </button>
          </div>
        </div>

        {/* Cards Display */}
        {cardsLoading && <div className="text-center py-4">카드 정보를 불러오는 중...</div>}
        {cardsError && (
          <div className="text-red-600 p-4 bg-red-50 rounded">
            오류: {cardsError.message}
          </div>
        )}
        {cards && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map(card => (
              <div key={card.id} className="border rounded p-4 hover:shadow-md">
                <h3 className="font-semibold">{card.name}</h3>
                <p className="text-sm text-gray-600">{card.company}</p>
                <p className="text-sm">연회비: {card.annualFee.toLocaleString()}원</p>
                <div className="mt-2">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                    {card.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Search Section */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Card Search</h2>
        <div className="mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="카드명 또는 카드사를 검색하세요..."
            className="w-full border rounded px-3 py-2"
          />
        </div>
        
        {searchLoading && <div>검색 중...</div>}
        {searchResults && searchResults.length > 0 && (
          <div className="space-y-2">
            {searchResults.map(card => (
              <div key={card.id} className="border rounded p-3">
                <span className="font-medium">{card.name}</span>
                <span className="text-gray-600 ml-2">({card.company})</span>
              </div>
            ))}
          </div>
        )}
        {searchQuery.length >= 2 && searchResults?.length === 0 && (
          <div className="text-gray-500">검색 결과가 없습니다.</div>
        )}
      </section>

      {/* Metadata Section */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Metadata</h2>
        {metadataLoading && <div>메타데이터 로딩 중...</div>}
        {metadata && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium mb-2">연령대</h3>
              <ul className="text-sm space-y-1">
                {metadata.ageGroups.map(age => (
                  <li key={age.value}>{age.label}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2">지역</h3>
              <ul className="text-sm space-y-1">
                {metadata.regions.slice(0, 5).map(region => (
                  <li key={region.value}>{region.label}</li>
                ))}
                {metadata.regions.length > 5 && <li>...</li>}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* Recommendation Section */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Create Recommendation</h2>
        <div className="p-4 bg-gray-50 rounded">
          <p className="mb-4 text-sm text-gray-600">
            샘플 데이터로 추천을 생성합니다 (19-34세, 서울, 지하철+버스 이용)
          </p>
          
          <button
            onClick={handleCreateRecommendation}
            disabled={isCreating}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
          >
            {isCreating ? '추천 생성 중...' : '추천 생성하기'}
          </button>
          
          {createError && (
            <div className="mt-2 text-red-600 text-sm">
              오류: {createError.message}
            </div>
          )}
          
          {recommendationResult && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded">
              <h4 className="font-medium text-green-800">추천 완료!</h4>
              <p className="text-sm text-green-700">
                추천 ID: {recommendationResult.recommendationId}
              </p>
              <p className="text-sm text-green-700">
                예상 월 교통비: {recommendationResult.averageMonthlySpending.toLocaleString()}원
              </p>
              <p className="text-sm text-green-700">
                추천 카드 수: {recommendationResult.recommendedCards.length}개
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Usage Tips */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Usage Tips</h2>
        <div className="bg-blue-50 p-4 rounded">
          <ul className="text-sm space-y-2">
            <li>• <strong>Loading States:</strong> 모든 쿼리는 isLoading 상태를 제공합니다</li>
            <li>• <strong>Error Handling:</strong> 에러는 자동으로 한국어 메시지로 변환됩니다</li>
            <li>• <strong>Caching:</strong> React Query가 자동으로 응답을 캐싱합니다</li>
            <li>• <strong>Refetching:</strong> refetch 함수로 수동 새로고침이 가능합니다</li>
            <li>• <strong>Mutations:</strong> 생성/수정 작업은 mutation을 사용합니다</li>
            <li>• <strong>Search:</strong> 검색은 2글자 이상 입력 시 자동 실행됩니다</li>
          </ul>
        </div>
      </section>
    </div>
  )
}

export default ApiUsageExample