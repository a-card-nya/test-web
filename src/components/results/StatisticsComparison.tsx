import { UserStatistics } from '../../types/recommendation'
import Card from '../common/Card'

interface StatisticsComparisonProps {
  userStatistics: UserStatistics
  className?: string
}

const StatisticsComparison = ({ userStatistics, className = '' }: StatisticsComparisonProps) => {
  const {
    userMonthlySpending,
    averageByAge,
    averageByRegion,
    percentileRank
  } = userStatistics

  // Calculate comparison percentages
  const ageComparison = averageByAge > 0 
    ? Math.round(((userMonthlySpending - averageByAge) / averageByAge) * 100)
    : 0

  const regionComparison = averageByRegion > 0 
    ? Math.round(((userMonthlySpending - averageByRegion) / averageByRegion) * 100)
    : 0

  const getComparisonText = (percentage: number, type: 'age' | 'region') => {
    const baseText = type === 'age' ? '동일 연령대 평균' : '동일 지역 평균'
    
    if (percentage > 10) {
      return `${baseText}보다 ${percentage}% 높음`
    } else if (percentage < -10) {
      return `${baseText}보다 ${Math.abs(percentage)}% 낮음`
    } else {
      return `${baseText}과 비슷함`
    }
  }

  const getComparisonColor = (percentage: number) => {
    if (percentage > 10) return 'text-red-600'
    if (percentage < -10) return 'text-green-600'
    return 'text-blue-600'
  }

  const getPercentileMessage = (percentile: number) => {
    if (percentile >= 80) {
      return {
        message: '상위 20% 이내의 높은 교통비를 지출하고 있어요',
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        icon: '📈'
      }
    } else if (percentile >= 60) {
      return {
        message: '평균보다 다소 높은 교통비를 지출하고 있어요',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        icon: '📊'
      }
    } else if (percentile >= 40) {
      return {
        message: '평균적인 수준의 교통비를 지출하고 있어요',
        color: 'text-blue-600',
        bgColor: 'bg-blue-50',
        icon: '📊'
      }
    } else if (percentile >= 20) {
      return {
        message: '평균보다 낮은 교통비를 지출하고 있어요',
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        icon: '📉'
      }
    } else {
      return {
        message: '매우 경제적으로 교통비를 지출하고 있어요',
        color: 'text-green-700',
        bgColor: 'bg-green-50',
        icon: '💚'
      }
    }
  }

  const percentileInfo = getPercentileMessage(percentileRank)

  return (
    <Card className={className}>
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          📊 다른 사용자와의 비교
        </h3>
        <p className="text-sm text-gray-600">
          비슷한 조건의 다른 사용자들과 교통비를 비교해보세요.
        </p>
      </div>

      {/* Percentile Rank */}
      <div className={`${percentileInfo.bgColor} rounded-lg p-4 mb-6`}>
        <div className="flex items-center justify-center mb-3">
          <span className="text-2xl mr-2">{percentileInfo.icon}</span>
          <h4 className="text-lg font-semibold text-gray-900">
            상위 {Math.round(100 - percentileRank)}% 위치
          </h4>
        </div>
        <p className={`text-center font-medium ${percentileInfo.color}`}>
          {percentileInfo.message}
        </p>
      </div>

      {/* Detailed Comparisons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Age Group Comparison */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="text-lg font-medium text-gray-900 mb-3">
            👥 연령대별 비교
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">내 교통비</span>
              <span className="font-semibold">
                {userMonthlySpending.toLocaleString()}원
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">연령대 평균</span>
              <span className="font-semibold">
                {averageByAge.toLocaleString()}원
              </span>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <p className={`text-sm font-medium ${getComparisonColor(ageComparison)}`}>
                {getComparisonText(ageComparison, 'age')}
              </p>
            </div>
          </div>
        </div>

        {/* Region Comparison */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="text-lg font-medium text-gray-900 mb-3">
            🗺️ 지역별 비교
          </h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">내 교통비</span>
              <span className="font-semibold">
                {userMonthlySpending.toLocaleString()}원
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">지역 평균</span>
              <span className="font-semibold">
                {averageByRegion.toLocaleString()}원
              </span>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <p className={`text-sm font-medium ${getComparisonColor(regionComparison)}`}>
                {getComparisonText(regionComparison, 'region')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Percentile Bar */}
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">
          전체 사용자 중 위치
        </h4>
        <div className="relative">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div 
              className="bg-gradient-to-r from-green-400 to-red-400 h-4 rounded-full relative"
              style={{ width: '100%' }}
            >
              <div 
                className="absolute top-0 w-3 h-3 bg-white border-2 border-gray-800 rounded-full transform -translate-y-0.5"
                style={{ left: `${percentileRank}%`, marginLeft: '-6px' }}
              />
            </div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>경제적</span>
            <span>평균</span>
            <span>높음</span>
          </div>
        </div>
        <p className="text-xs text-gray-600 mt-2 text-center">
          전체 사용자 중 상위 {Math.round(100 - percentileRank)}% 위치에 있습니다
        </p>
      </div>

      {/* Insights */}
      <div className="bg-blue-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">💡 인사이트</h4>
        <div className="space-y-1 text-sm text-blue-800">
          {ageComparison > 20 && (
            <p>• 동일 연령대보다 교통비가 높아 카드 변경 효과가 클 것으로 예상됩니다.</p>
          )}
          {regionComparison > 20 && (
            <p>• 지역 평균보다 교통비가 높아 지역 혜택 카드를 고려해보세요.</p>
          )}
          {percentileRank < 30 && (
            <p>• 이미 경제적으로 교통비를 관리하고 계시네요!</p>
          )}
          {percentileRank > 70 && (
            <p>• 추천 카드로 변경하면 상당한 절약 효과를 볼 수 있을 것 같아요.</p>
          )}
        </div>
      </div>
    </Card>
  )
}

export default StatisticsComparison