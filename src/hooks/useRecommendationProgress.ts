import { useState, useEffect, useCallback } from 'react'

interface ProgressStep {
  id: string
  label: string
  description?: string
  duration?: number
}

const RECOMMENDATION_STEPS: ProgressStep[] = [
  {
    id: 'validation',
    label: '입력 데이터 검증',
    description: '입력하신 정보를 확인하고 있습니다',
    duration: 500
  },
  {
    id: 'profile',
    label: '사용자 프로필 생성',
    description: '교통 이용 패턴을 분석하고 있습니다',
    duration: 800
  },
  {
    id: 'cards',
    label: '적합한 카드 검색',
    description: '조건에 맞는 교통카드를 찾고 있습니다',
    duration: 1000
  },
  {
    id: 'calculation',
    label: '비용 및 혜택 계산',
    description: '각 카드별 예상 비용을 계산하고 있습니다',
    duration: 1200
  },
  {
    id: 'ranking',
    label: '추천 순위 결정',
    description: '최적의 카드를 선별하고 있습니다',
    duration: 600
  },
  {
    id: 'statistics',
    label: '통계 데이터 생성',
    description: '비교 통계를 준비하고 있습니다',
    duration: 400
  }
]

export const useRecommendationProgress = () => {
  const [currentStep, setCurrentStep] = useState(-1)
  const [isComplete, setIsComplete] = useState(false)
  const [isRunning, setIsRunning] = useState(false)

  const startProgress = useCallback(() => {
    setCurrentStep(0)
    setIsComplete(false)
    setIsRunning(true)
  }, [])

  const completeProgress = useCallback(() => {
    setCurrentStep(RECOMMENDATION_STEPS.length - 1)
    setIsComplete(true)
    setIsRunning(false)
  }, [])

  const resetProgress = useCallback(() => {
    setCurrentStep(-1)
    setIsComplete(false)
    setIsRunning(false)
  }, [])

  useEffect(() => {
    if (!isRunning || isComplete) return

    const step = RECOMMENDATION_STEPS[currentStep]
    if (!step) return

    const timer = setTimeout(() => {
      if (currentStep < RECOMMENDATION_STEPS.length - 1) {
        setCurrentStep(prev => prev + 1)
      } else {
        completeProgress()
      }
    }, step.duration || 1000)

    return () => clearTimeout(timer)
  }, [currentStep, isRunning, isComplete, completeProgress])

  const getCurrentStepInfo = () => {
    if (currentStep >= 0 && currentStep < RECOMMENDATION_STEPS.length) {
      return RECOMMENDATION_STEPS[currentStep]
    }
    return null
  }

  const getProgressPercentage = () => {
    if (isComplete) return 100
    if (currentStep < 0) return 0
    return ((currentStep + 1) / RECOMMENDATION_STEPS.length) * 100
  }

  return {
    steps: RECOMMENDATION_STEPS,
    currentStep,
    isComplete,
    isRunning,
    startProgress,
    completeProgress,
    resetProgress,
    getCurrentStepInfo,
    getProgressPercentage
  }
}