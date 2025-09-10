import React from 'react'
import { useFormContext, Controller } from 'react-hook-form'
import { RecommendationRequest } from '../../types/recommendation'
import { AgeGroup, Region, TransportType } from '../../types/common'
import { validationRules } from './FormValidation'
import SelectField from './fields/SelectField'
import CheckboxGroup from './fields/CheckboxGroup'
import NumberInput from './fields/NumberInput'
import ToggleField from './fields/ToggleField'

const PatternInputStep: React.FC = () => {
  const { control, watch, formState: { errors } } = useFormContext<RecommendationRequest>()
  
  const selectedRegion = watch('region')

  const ageGroupOptions = [
    { value: AgeGroup.AGE_19_34, label: '19-34세 (청년)' },
    { value: AgeGroup.AGE_35_39, label: '35-39세' },
    { value: AgeGroup.AGE_40_64, label: '40-64세' },
    { value: AgeGroup.AGE_65_PLUS, label: '65세 이상 (경로)' }
  ]

  const regionOptions = [
    { value: Region.SEOUL, label: '서울특별시' },
    { value: Region.BUSAN, label: '부산광역시' },
    { value: Region.DAEGU, label: '대구광역시' },
    { value: Region.INCHEON, label: '인천광역시' },
    { value: Region.GWANGJU, label: '광주광역시' },
    { value: Region.DAEJEON, label: '대전광역시' },
    { value: Region.ULSAN, label: '울산광역시' },
    { value: Region.SEJONG, label: '세종특별자치시' },
    { value: Region.GYEONGGI, label: '경기도' },
    { value: Region.GANGWON, label: '강원도' },
    { value: Region.CHUNGBUK, label: '충청북도' },
    { value: Region.CHUNGNAM, label: '충청남도' },
    { value: Region.JEONBUK, label: '전라북도' },
    { value: Region.JEONNAM, label: '전라남도' },
    { value: Region.GYEONGBUK, label: '경상북도' },
    { value: Region.GYEONGNAM, label: '경상남도' },
    { value: Region.JEJU, label: '제주특별자치도' }
  ]

  const transportOptions = [
    { 
      value: TransportType.SUBWAY, 
      label: '지하철/전철',
      description: '도시철도, KTX, SRT 포함'
    },
    { 
      value: TransportType.BUS, 
      label: '버스',
      description: '시내버스, 마을버스, 광역버스'
    },
    { 
      value: TransportType.BIKE, 
      label: '공공자전거',
      description: '따릉이, 누비자 등'
    },
    { 
      value: TransportType.AIRPORT_BUS, 
      label: '공항버스',
      description: '공항리무진, 공항철도'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          교통 이용 패턴을 알려주세요
        </h3>
        <p className="text-sm text-gray-600">
          정확한 추천을 위해 평소 교통 이용 패턴을 입력해주세요
        </p>
      </div>

      {/* Age Group Selection */}
      <div>
        <Controller
          name="ageGroup"
          control={control}
          rules={validationRules.ageGroup}
          render={({ field }) => (
            <SelectField
              label="연령대"
              placeholder="연령대를 선택해주세요"
              options={ageGroupOptions}
              value={field.value}
              onChange={field.onChange}
              error={errors.ageGroup?.message}
              required
            />
          )}
        />
      </div>

      {/* Region Selection */}
      <div>
        <Controller
          name="region"
          control={control}
          rules={validationRules.region}
          render={({ field }) => (
            <SelectField
              label="주요 활동 지역"
              placeholder="지역을 선택해주세요"
              options={regionOptions}
              value={field.value}
              onChange={field.onChange}
              error={errors.region?.message}
              required
            />
          )}
        />
      </div>

      {/* Climate Line Toggle */}
      {selectedRegion === Region.SEOUL && (
        <div>
          <Controller
            name="useClimateLine"
            control={control}
            render={({ field }) => (
              <ToggleField
                label="기후동행카드 이용 의향"
                description="서울시 대중교통 무제한 이용권 (월 65,000원)"
                checked={field.value}
                onChange={field.onChange}
              />
            )}
          />
        </div>
      )}

      {/* Busan Voucher Toggle */}
      {selectedRegion === Region.BUSAN && (
        <div>
          <Controller
            name="useBusanVoucher"
            control={control}
            render={({ field }) => (
              <ToggleField
                label="부산 교통카드 바우처 이용 의향"
                description="부산시 대중교통 할인 혜택"
                checked={field.value || false}
                onChange={field.onChange}
              />
            )}
          />
        </div>
      )}

      {/* Transport Type Selection */}
      <div>
        <Controller
          name="mainTransport"
          control={control}
          rules={validationRules.mainTransport}
          render={({ field }) => (
            <CheckboxGroup
              label="주요 교통수단"
              description="자주 이용하는 교통수단을 선택해주세요 (최대 3개)"
              options={transportOptions}
              value={field.value || []}
              onChange={field.onChange}
              error={errors.mainTransport?.message}
              maxSelection={3}
              required
            />
          )}
        />
      </div>

      {/* Average Rides Per Week */}
      <div>
        <Controller
          name="averageRidesPerWeek"
          control={control}
          rules={validationRules.averageRidesPerWeek}
          render={({ field }) => (
            <NumberInput
              label="주간 평균 이용 횟수"
              placeholder="예: 10"
              value={field.value}
              onChange={field.onChange}
              error={errors.averageRidesPerWeek?.message}
              min={1}
              max={50}
              suffix="회"
              helpText="일주일 동안 대중교통을 이용하는 총 횟수를 입력해주세요"
              required
            />
          )}
        />
      </div>

      {/* Usage Pattern Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="text-blue-600 text-lg">💡</div>
          <div>
            <h4 className="text-sm font-medium text-blue-900 mb-1">
              이용 패턴 입력 팁
            </h4>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• 출퇴근, 등하교 등 정기적인 이용을 포함해서 계산해주세요</li>
              <li>• 주말 이용도 함께 고려해주세요</li>
              <li>• 환승도 각각 1회로 계산됩니다</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PatternInputStep