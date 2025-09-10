import React, { useState, useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { AxiosError } from 'axios'
import { RecommendationRequest, PatternInputData, PreferenceInputData } from '../../types/recommendation'
import { useCreateRecommendation } from '../../hooks/useRecommendation'
import { useRecommendationProgress } from '../../hooks/useRecommendationProgress'
import { useFormValidation, validationRules } from '../../hooks/useFormValidation'
import { processApiError, getUserFriendlyErrorMessage } from '../../utils/apiErrorHandler'
import PatternInputStep from './PatternInputStep'
import PreferenceInputStep from './PreferenceInputStep'
import FormSummaryStep from './FormSummaryStep'
import StepNavigation from './StepNavigation'
import LoadingSpinner from '../common/LoadingSpinner'
import ProgressIndicator from '../common/ProgressIndicator'
import ErrorMessage from '../common/ErrorMessage'

export enum FormStep {
  PATTERN = 0,
  PREFERENCE = 1,
  SUMMARY = 2
}

interface RecommendationFormProps {
  onSubmit?: (data: RecommendationRequest) => void
}

const RecommendationForm: React.FC<RecommendationFormProps> = ({ onSubmit }) => {
  const [currentStep, setCurrentStep] = useState<FormStep>(FormStep.PATTERN)
  const navigate = useNavigate()
  
  const methods = useForm<RecommendationRequest>({
    mode: 'onChange',
    defaultValues: {
      ageGroup: undefined,
      region: undefined,
      useClimateLine: false,
      useBusanVoucher: false,
      mainTransport: [],
      averageRidesPerWeek: 0,
      preferredCardCompanies: [],
      preferredCardTypes: [],
      annualFeeLimit: 0,
      preferredPaymentMethod: undefined,
      preferredCardForm: undefined,
      socialGroup: undefined
    }
  })

  const { mutate: createRecommendation, isPending, error } = useCreateRecommendation()
  
  const {
    steps: progressSteps,
    currentStep: progressStep,
    isComplete: progressComplete,
    isRunning: progressRunning,
    startProgress,
    completeProgress,
    resetProgress
  } = useRecommendationProgress()

  const formValidation = useFormValidation({
    watch: methods.watch,
    setError: methods.setError,
    clearErrors: methods.clearErrors,
    mode: 'onChange'
  })

  // Setup field validations
  useEffect(() => {
    formValidation.addFieldValidation('region', [
      validationRules.required('지역을 선택해주세요')
    ])
    
    formValidation.addFieldValidation('ageGroup', [
      validationRules.required('연령대를 선택해주세요')
    ])
    
    formValidation.addFieldValidation('mainTransport', [
      validationRules.custom(
        (value) => Array.isArray(value) && value.length > 0,
        '주요 교통수단을 하나 이상 선택해주세요'
      )
    ])
    
    formValidation.addFieldValidation('averageRidesPerWeek', [
      validationRules.required('주간 평균 이용 횟수를 입력해주세요'),
      validationRules.min(0, '0 이상의 값을 입력해주세요'),
      validationRules.max(100, '100 이하의 값을 입력해주세요')
    ])
  }, [formValidation])

  const steps = [
    { title: '이용 패턴', description: '교통 이용 패턴을 입력해주세요' },
    { title: '카드 선호도', description: '선호하는 카드 조건을 선택해주세요' },
    { title: '입력 확인', description: '입력한 정보를 확인해주세요' }
  ]

  const handleNext = async () => {
    const isValid = await methods.trigger()
    if (isValid && currentStep < FormStep.SUMMARY) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > FormStep.PATTERN) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (data: RecommendationRequest) => {
    // Validate all fields before submission
    const isValid = await formValidation.validateAllFields()
    if (!isValid) {
      return
    }

    if (onSubmit) {
      onSubmit(data)
    } else {
      // Start progress indicator
      startProgress()
      
      createRecommendation(data, {
        onSuccess: (response) => {
          completeProgress()
          setTimeout(() => {
            navigate(`/result/${response.recommendationId}`)
          }, 1000) // Show completion for a moment
        },
        onError: () => {
          resetProgress()
        }
      })
    }
  }

  const renderCurrentStep = () => {
    switch (currentStep) {
      case FormStep.PATTERN:
        return <PatternInputStep />
      case FormStep.PREFERENCE:
        return <PreferenceInputStep />
      case FormStep.SUMMARY:
        return <FormSummaryStep />
      default:
        return <PatternInputStep />
    }
  }

  const isLastStep = currentStep === FormStep.SUMMARY
  const isFirstStep = currentStep === FormStep.PATTERN

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex items-center ${
                index < steps.length - 1 ? 'flex-1' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  index <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {index + 1}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-4 ${
                    index < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">
            {steps[currentStep].title}
          </h2>
          <p className="text-gray-600 text-sm">
            {steps[currentStep].description}
          </p>
        </div>
      </div>

      {/* Form Content */}
      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(handleSubmit)} className="space-y-6">
          <div className="card">
            {renderCurrentStep()}
          </div>

          {/* Error Display */}
          {error && (
            <ErrorMessage 
              message={getUserFriendlyErrorMessage(processApiError(error as AxiosError))}
              errorType={processApiError(error as AxiosError).type}
              onRetry={() => {
                const formData = methods.getValues()
                createRecommendation(formData, {
                  onSuccess: (response) => {
                    navigate(`/result/${response.recommendationId}`)
                  }
                })
              }}
            />
          )}

          {/* Navigation */}
          <StepNavigation
            currentStep={currentStep}
            totalSteps={steps.length}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onSubmit={methods.handleSubmit(handleSubmit)}
            isSubmitting={isPending}
            isFirstStep={isFirstStep}
            isLastStep={isLastStep}
          />
        </form>
      </FormProvider>

      {/* Loading Overlay with Progress */}
      {isPending && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                추천 결과 계산 중
              </h3>
              <p className="text-sm text-gray-600">
                최적의 교통카드를 찾고 있습니다
              </p>
            </div>
            
            {progressRunning ? (
              <ProgressIndicator
                steps={progressSteps}
                currentStep={progressStep}
                isComplete={progressComplete}
              />
            ) : (
              <LoadingSpinner 
                size="lg" 
                message="서버와 연결 중입니다..."
                variant="spinner"
                showProgress={false}
              />
            )}
            
            <div className="mt-6 text-center">
              <p className="text-xs text-gray-500">
                잠시만 기다려주세요. 보통 10-15초 정도 소요됩니다.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RecommendationForm