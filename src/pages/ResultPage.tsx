import { useParams } from 'react-router-dom'
import { AxiosError } from 'axios'
import { useRecommendation } from '../hooks/useRecommendation'
import { RecommendationResult } from '../components/results'
import { processApiError, getUserFriendlyErrorMessage } from '../utils/apiErrorHandler'
import ErrorPage from '../components/common/ErrorPage'
import ErrorMessage from '../components/common/ErrorMessage'

const ResultPage = () => {
  const { id } = useParams<{ id: string }>()
  
  const { 
    data: recommendation, 
    isLoading, 
    error,
    refetch
  } = useRecommendation(id)

  // Handle case where ID is not provided
  if (!id) {
    return (
      <ErrorPage
        title="잘못된 접근"
        message="추천 결과 ID가 제공되지 않았습니다."
        showBackButton={true}
        showHomeButton={true}
      />
    )
  }

  // Handle error cases with appropriate error pages
  if (error) {
    const processedError = processApiError(error as AxiosError)
    
    return (
      <ErrorPage
        title="추천 결과를 불러올 수 없습니다"
        message={getUserFriendlyErrorMessage(processedError)}
        errorType={processedError.type}
        statusCode={processedError.statusCode}
        onRetry={() => refetch()}
        showBackButton={true}
        showHomeButton={true}
      />
    )
  }

  return (
    <RecommendationResult
      data={recommendation!}
      loading={isLoading}
      error={null}
    />
  )
}

export default ResultPage