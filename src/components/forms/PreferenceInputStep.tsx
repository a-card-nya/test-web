import React from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { RecommendationRequest } from '../../types/recommendation'
import { CardType, PaymentMethod, CardForm, SocialGroup } from '../../types/common'
import { validationRules } from './FormValidation'
import SelectField from './fields/SelectField'
import CheckboxGroup from './fields/CheckboxGroup'
import NumberInput from './fields/NumberInput'

const PreferenceInputStep: React.FC = () => {
  const { control, formState: { errors } } = useFormContext<RecommendationRequest>()

  const cardCompanyOptions = [
    { value: 'KB국민카드', label: 'KB국민카드' },
    { value: '신한카드', label: '신한카드' },
    { value: '삼성카드', label: '삼성카드' },
    { value: '현대카드', label: '현대카드' },
    { value: 'BC카드', label: 'BC카드' },
    { value: '롯데카드', label: '롯데카드' },
    { value: 'NH농협카드', label: 'NH농협카드' },
    { value: '하나카드', label: '하나카드' },
    { value: '우리카드', label: '우리카드' },
    { value: '시티카드', label: '시티카드' },
    { value: '상관없음', label: '상관없음' }
  ]

  const cardTypeOptions = [
    { 
      value: CardType.CREDIT, 
      label: '신용카드',
      description: '후불 결제, 신용 한도 내에서 사용'
    },
    { 
      value: CardType.DEBIT, 
      label: '체크카드',
      description: '계좌 잔액 내에서 즉시 결제'
    },
    { 
      value: CardType.PREPAID, 
      label: '선불카드',
      description: '미리 충전한 금액 내에서 사용'
    }
  ]

  const paymentMethodOptions = [
    { value: PaymentMethod.PREPAID, label: '선불 (충전식)' },
    { value: PaymentMethod.POSTPAID, label: '후불 (정기결제)' },
    { value: PaymentMethod.BOTH, label: '선불/후불 모두 가능' }
  ]

  const cardFormOptions = [
    { value: CardForm.PHYSICAL, label: '실물카드' },
    { value: CardForm.MOBILE, label: '모바일카드' },
    { value: CardForm.BOTH, label: '실물/모바일 모두' }
  ]

  const socialGroupOptions = [
    { value: SocialGroup.GENERAL, label: '일반' },
    { value: SocialGroup.YOUTH, label: '청년 (만 19-34세)' },
    { value: SocialGroup.MULTI_CHILD, label: '다자녀 가정' },
    { value: SocialGroup.LOW_INCOME, label: '저소득층' }
  ]

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          카드 선호도를 알려주세요
        </h3>
        <p className="text-sm text-gray-600">
          선호하는 카드 조건을 선택하시면 더 정확한 추천을 받을 수 있습니다
        </p>
      </div>

      {/* Preferred Card Companies */}
      <div>
        <Controller
          name="preferredCardCompanies"
          control={control}
          rules={validationRules.preferredCardCompanies}
          render={({ field }) => (
            <CheckboxGroup
              label="선호 카드사"
              description="선호하는 카드사를 선택해주세요 (최대 3개)"
              options={cardCompanyOptions}
              value={field.value || []}
              onChange={field.onChange}
              error={errors.preferredCardCompanies?.message}
              maxSelection={3}
              required
            />
          )}
        />
      </div>

      {/* Preferred Card Types */}
      <div>
        <Controller
          name="preferredCardTypes"
          control={control}
          rules={validationRules.preferredCardTypes}
          render={({ field }) => (
            <CheckboxGroup
              label="선호 카드 타입"
              description="선호하는 카드 타입을 선택해주세요"
              options={cardTypeOptions}
              value={field.value || []}
              onChange={field.onChange}
              error={errors.preferredCardTypes?.message}
              required
            />
          )}
        />
      </div>

      {/* Annual Fee Limit */}
      <div>
        <Controller
          name="annualFeeLimit"
          control={control}
          rules={validationRules.annualFeeLimit}
          render={({ field }) => (
            <NumberInput
              label="연회비 한도"
              placeholder="예: 50000"
              value={field.value}
              onChange={field.onChange}
              error={errors.annualFeeLimit?.message}
              min={0}
              max={200000}
              step={10000}
              suffix="원"
              helpText="연회비로 지불할 수 있는 최대 금액을 입력해주세요"
              required
            />
          )}
        />
      </div>

      {/* Preferred Payment Method */}
      <div>
        <Controller
          name="preferredPaymentMethod"
          control={control}
          rules={validationRules.preferredPaymentMethod}
          render={({ field }) => (
            <SelectField
              label="선호 결제 방식"
              placeholder="결제 방식을 선택해주세요"
              options={paymentMethodOptions}
              value={field.value}
              onChange={field.onChange}
              error={errors.preferredPaymentMethod?.message}
              required
            />
          )}
        />
      </div>

      {/* Preferred Card Form */}
      <div>
        <Controller
          name="preferredCardForm"
          control={control}
          rules={validationRules.preferredCardForm}
          render={({ field }) => (
            <SelectField
              label="선호 카드 형태"
              placeholder="카드 형태를 선택해주세요"
              options={cardFormOptions}
              value={field.value}
              onChange={field.onChange}
              error={errors.preferredCardForm?.message}
              required
            />
          )}
        />
      </div>

      {/* Social Group */}
      <div>
        <Controller
          name="socialGroup"
          control={control}
          rules={validationRules.socialGroup}
          render={({ field }) => (
            <SelectField
              label="해당 사항"
              placeholder="해당하는 항목을 선택해주세요"
              options={socialGroupOptions}
              value={field.value}
              onChange={field.onChange}
              error={errors.socialGroup?.message}
              required
            />
          )}
        />
      </div>

      {/* Card Preference Info */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="text-green-600 text-lg">💳</div>
          <div>
            <h4 className="text-sm font-medium text-green-900 mb-1">
              카드 선택 가이드
            </h4>
            <ul className="text-xs text-green-800 space-y-1">
              <li>• 신용카드: 포인트/마일리지 적립률이 높지만 연회비가 있을 수 있습니다</li>
              <li>• 체크카드: 연회비가 없고 계좌 잔액 내에서만 사용 가능합니다</li>
              <li>• 선불카드: 충전식으로 사용하며 분실 위험이 적습니다</li>
              <li>• 모바일카드: 스마트폰으로 편리하게 사용할 수 있습니다</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PreferenceInputStep