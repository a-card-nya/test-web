import { RecommendationResponse } from '../../types/recommendation'
import Card from '../common/Card'
import LoadingSpinner from '../common/LoadingSpinner'
import ErrorMessage from '../common/ErrorMessage'
import CardRecommendationCard from './CardRecommendationCard'
import SavingsDisplay from './SavingsDisplay'
import CostComparisonChart from './CostComparisonChart'
import MonthlySpendingChart from './MonthlySpendingChart'
import StatisticsComparison from './StatisticsComparison'
import ShareResults from './ShareResults'
import ResultActions from './ResultActions'

interface RecommendationResultProps {
  data: RecommendationResponse
  loading?: boolean
  error?: string | null
}

const RecommendationResult = ({ data, loading, error }: RecommendationResultProps) => {
  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <LoadingSpinner size="lg" message="추천 결과를 불러오는 중..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ErrorMessage message={error} />
      </div>
    )
  }

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ErrorMessage message="추천 결과를 찾을 수 없습니다." />
      </div>
    )
  }

  const bestCard = data.recommendedCards[0]
  const totalSavings = bestCard ? bestCard.savingsAmount : 0

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          맞춤 교통카드 추천 결과
        </h1>
        <p className="text-lg text-gray-600 mb-2">
          {data.region} 지역 · {data.ageGroup} 연령대
        </p>
        <p className="text-sm text-gray-500">
          월 평균 교통비: {data.averageMonthlySpending.toLocaleString()}원
        </p>
      </div>

      {/* Savings Summary */}
      {totalSavings > 0 && (
        <SavingsDisplay 
          savingsAmount={totalSavings}
          currentSpending={data.averageMonthlySpending}
          className="mb-8"
        />
      )}

      {/* Recommended Cards */}
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          추천 교통카드
        </h2>
        
        {data.recommendedCards.length === 0 ? (
          <Card>
            <div className="text-center py-8">
              <div className="text-4xl mb-4">😔</div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                추천할 수 있는 카드가 없습니다
              </h3>
              <p className="text-gray-600">
                입력하신 조건에 맞는 교통카드를 찾을 수 없습니다. 
                조건을 다시 확인해보시거나 다른 옵션을 시도해보세요.
              </p>
            </div>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            {data.recommendedCards.map((card, index) => (
              <CardRecommendationCard
                key={card.id}
                card={card}
                rank={index + 1}
                isTopRecommendation={index === 0}
              />
            ))}
          </div>
        )}
      </div>

      {/* Cost Comparison Charts */}
      {data.recommendedCards.length > 0 && (
        <div className="mt-8 space-y-6">
          <CostComparisonChart
            recommendedCards={data.recommendedCards}
            currentSpending={data.averageMonthlySpending}
          />
          
          <MonthlySpendingChart
            recommendedCards={data.recommendedCards}
            currentSpending={data.averageMonthlySpending}
          />
        </div>
      )}

      {/* Statistics Comparison */}
      {data.userStatistics && (
        <StatisticsComparison
          userStatistics={data.userStatistics}
          className="mt-8"
        />
      )}

      {/* Share and Actions */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ShareResults recommendation={data} />
        <ResultActions recommendation={data} />
      </div>

      {/* Additional Information */}
      <Card className="mt-8">
        <div className="text-center">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            💡 추천 결과 안내
          </h3>
          <p className="text-sm text-gray-600">
            이 추천 결과는 입력하신 교통 이용 패턴을 바탕으로 계산되었습니다. 
            실제 혜택은 카드사 정책 변경이나 개인의 이용 패턴에 따라 달라질 수 있습니다.
          </p>
        </div>
      </Card>
    </div>
  )
}

export default RecommendationResult