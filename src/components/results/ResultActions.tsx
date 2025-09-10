import { useNavigate } from 'react-router-dom'
import { RecommendationResponse } from '../../types/recommendation'
import Card from '../common/Card'
import Button from '../common/Button'

interface ResultActionsProps {
  recommendation: RecommendationResponse
  className?: string
}

const ResultActions = ({ recommendation, className = '' }: ResultActionsProps) => {
  const navigate = useNavigate()

  // Navigate to new recommendation form
  const handleNewRecommendation = () => {
    navigate('/recommendation')
  }

  // Navigate to recommendation form with pre-filled data
  const handleEditRecommendation = () => {
    // Store current recommendation data in sessionStorage for pre-filling
    const formData = {
      region: recommendation.region,
      ageGroup: recommendation.ageGroup,
      // Add other fields as needed based on the recommendation data
    }
    
    sessionStorage.setItem('editRecommendationData', JSON.stringify(formData))
    navigate('/recommendation?edit=true')
  }

  // Navigate to card comparison page
  const handleCompareCards = () => {
    navigate('/comparison')
  }

  // Navigate back to home
  const handleBackToHome = () => {
    navigate('/')
  }

  return (
    <Card className={className}>
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          🎯 다음 단계
        </h3>
        <p className="text-sm text-gray-600">
          추천 결과가 마음에 드시나요? 다른 옵션도 확인해보세요!
        </p>
      </div>

      <div className="space-y-4">
        {/* Primary Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            variant="primary"
            fullWidth
            onClick={handleNewRecommendation}
            className="flex items-center justify-center"
          >
            <span className="mr-2">🔄</span>
            다시 추천받기
          </Button>
          
          <Button
            variant="outline"
            fullWidth
            onClick={handleEditRecommendation}
            className="flex items-center justify-center"
          >
            <span className="mr-2">✏️</span>
            입력 정보 수정
          </Button>
        </div>

        {/* Secondary Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            variant="ghost"
            fullWidth
            onClick={handleCompareCards}
            className="flex items-center justify-center"
          >
            <span className="mr-2">📊</span>
            전체 카드 비교
          </Button>
          
          <Button
            variant="ghost"
            fullWidth
            onClick={handleBackToHome}
            className="flex items-center justify-center"
          >
            <span className="mr-2">🏠</span>
            홈으로 돌아가기
          </Button>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="text-sm font-medium text-blue-900 mb-2">💡 추천 팁</h4>
        <div className="space-y-1 text-sm text-blue-800">
          <p>• 교통 이용 패턴이 바뀌면 다시 추천받아보세요</p>
          <p>• 여러 카드를 비교해보고 최적의 선택을 하세요</p>
          <p>• 카드 신청 전 각 카드사의 최신 혜택을 확인하세요</p>
        </div>
      </div>

      {/* Feedback Section */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="text-center">
          <h4 className="text-sm font-medium text-gray-900 mb-2">
            서비스가 도움이 되셨나요?
          </h4>
          <div className="flex justify-center space-x-2">
            <button className="text-2xl hover:scale-110 transition-transform">
              👍
            </button>
            <button className="text-2xl hover:scale-110 transition-transform">
              👎
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            피드백을 통해 더 나은 서비스를 제공하겠습니다
          </p>
        </div>
      </div>
    </Card>
  )
}

export default ResultActions