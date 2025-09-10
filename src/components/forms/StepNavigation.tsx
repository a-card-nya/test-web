import React from 'react'
import Button from '../common/Button'
import LoadingSpinner from '../common/LoadingSpinner'

interface StepNavigationProps {
  currentStep: number
  totalSteps: number
  onNext: () => void
  onPrevious: () => void
  onSubmit: () => void
  isSubmitting: boolean
  isFirstStep: boolean
  isLastStep: boolean
}

const StepNavigation: React.FC<StepNavigationProps> = ({
  currentStep,
  totalSteps,
  onNext,
  onPrevious,
  onSubmit,
  isSubmitting,
  isFirstStep,
  isLastStep
}) => {
  return (
    <div className="flex justify-between items-center pt-6 border-t border-gray-200">
      <div>
        {!isFirstStep && (
          <Button
            type="button"
            variant="outline"
            onClick={onPrevious}
            disabled={isSubmitting}
          >
            이전
          </Button>
        )}
      </div>

      <div className="flex items-center space-x-2 text-sm text-gray-500">
        <span>{currentStep + 1}</span>
        <span>/</span>
        <span>{totalSteps}</span>
      </div>

      <div>
        {isLastStep ? (
          <Button
            type="button"
            onClick={onSubmit}
            disabled={isSubmitting}
            className="min-w-[120px]"
          >
            {isSubmitting ? (
              <div className="flex items-center space-x-2">
                <LoadingSpinner size="xs" />
                <span>처리중...</span>
              </div>
            ) : (
              '추천받기'
            )}
          </Button>
        ) : (
          <Button
            type="button"
            onClick={onNext}
            disabled={isSubmitting}
          >
            다음
          </Button>
        )}
      </div>
    </div>
  )
}

export default StepNavigation