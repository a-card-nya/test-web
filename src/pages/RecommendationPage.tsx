import React from 'react'
import RecommendationForm from '../components/forms/RecommendationForm'

const RecommendationPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          교통카드 추천받기
        </h1>
        <p className="text-gray-600">
          간단한 정보를 입력하시면 맞춤형 교통카드를 추천해드립니다.
        </p>
      </div>

      <RecommendationForm />
    </div>
  )
}

export default RecommendationPage