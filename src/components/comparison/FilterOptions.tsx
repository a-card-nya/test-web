import React from 'react'
import { CardFilter } from '../../types/card'
import { CardCategory, CardType, PaymentMethod, CardForm, Region } from '../../types/common'
import Button from '../common/Button'

interface FilterOptionsProps {
  filter: CardFilter
  onFilterChange: (filter: CardFilter) => void
  onClearFilters: () => void
}

const FilterOptions: React.FC<FilterOptionsProps> = ({
  filter,
  onFilterChange,
  onClearFilters
}) => {
  const handleCategoryChange = (category: CardCategory, checked: boolean) => {
    const categories = filter.category || []
    const newCategories = checked
      ? [...categories, category]
      : categories.filter(c => c !== category)
    
    onFilterChange({ ...filter, category: newCategories })
  }

  const handleRegionChange = (region: Region, checked: boolean) => {
    const regions = filter.region || []
    const newRegions = checked
      ? [...regions, region]
      : regions.filter(r => r !== region)
    
    onFilterChange({ ...filter, region: newRegions })
  }

  const handleTypeChange = (type: CardType, checked: boolean) => {
    const types = filter.type || []
    const newTypes = checked
      ? [...types, type]
      : types.filter(t => t !== type)
    
    onFilterChange({ ...filter, type: newTypes })
  }

  const handlePaymentMethodChange = (method: PaymentMethod, checked: boolean) => {
    const methods = filter.paymentMethod || []
    const newMethods = checked
      ? [...methods, method]
      : methods.filter(m => m !== method)
    
    onFilterChange({ ...filter, paymentMethod: newMethods })
  }

  const handleFormChange = (form: CardForm, checked: boolean) => {
    const forms = filter.form || []
    const newForms = checked
      ? [...forms, form]
      : forms.filter(f => f !== form)
    
    onFilterChange({ ...filter, form: newForms })
  }

  const handleAnnualFeeChange = (maxFee: number | undefined) => {
    onFilterChange({ ...filter, maxAnnualFee: maxFee })
  }

  const hasActiveFilters = () => {
    return (
      (filter.category && filter.category.length > 0) ||
      (filter.region && filter.region.length > 0) ||
      (filter.type && filter.type.length > 0) ||
      (filter.paymentMethod && filter.paymentMethod.length > 0) ||
      (filter.form && filter.form.length > 0) ||
      filter.maxAnnualFee !== undefined
    )
  }

  return (
    <div className="card space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">필터 옵션</h3>
        {hasActiveFilters() && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClearFilters}
          >
            필터 초기화
          </Button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3">카테고리</h4>
        <div className="space-y-2">
          {Object.values(CardCategory).map((category) => (
            <label key={category} className="flex items-center">
              <input
                type="checkbox"
                checked={filter.category?.includes(category) || false}
                onChange={(e) => handleCategoryChange(category, e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {category === CardCategory.KPASS ? 'K-Pass' :
                 category === CardCategory.CLIMATE ? '기후동행카드' :
                 category === CardCategory.CREDIT_BENEFIT ? '혜택카드' : category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Region Filter */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3">지역</h4>
        <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
          {Object.values(Region).map((region) => (
            <label key={region} className="flex items-center">
              <input
                type="checkbox"
                checked={filter.region?.includes(region) || false}
                onChange={(e) => handleRegionChange(region, e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {region === Region.SEOUL ? '서울' :
                 region === Region.BUSAN ? '부산' :
                 region === Region.DAEGU ? '대구' :
                 region === Region.INCHEON ? '인천' :
                 region === Region.GWANGJU ? '광주' :
                 region === Region.DAEJEON ? '대전' :
                 region === Region.ULSAN ? '울산' :
                 region === Region.SEJONG ? '세종' :
                 region === Region.GYEONGGI ? '경기' :
                 region === Region.GANGWON ? '강원' :
                 region === Region.CHUNGBUK ? '충북' :
                 region === Region.CHUNGNAM ? '충남' :
                 region === Region.JEONBUK ? '전북' :
                 region === Region.JEONNAM ? '전남' :
                 region === Region.GYEONGBUK ? '경북' :
                 region === Region.GYEONGNAM ? '경남' :
                 region === Region.JEJU ? '제주' : region}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Card Type Filter */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3">카드 타입</h4>
        <div className="space-y-2">
          {Object.values(CardType).map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="checkbox"
                checked={filter.type?.includes(type) || false}
                onChange={(e) => handleTypeChange(type, e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {type === CardType.CREDIT ? '신용카드' :
                 type === CardType.DEBIT ? '체크카드' :
                 type === CardType.PREPAID ? '선불카드' : type}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Payment Method Filter */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3">결제 방식</h4>
        <div className="space-y-2">
          {Object.values(PaymentMethod).map((method) => (
            <label key={method} className="flex items-center">
              <input
                type="checkbox"
                checked={filter.paymentMethod?.includes(method) || false}
                onChange={(e) => handlePaymentMethodChange(method, e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {method === PaymentMethod.PREPAID ? '선불' :
                 method === PaymentMethod.POSTPAID ? '후불' :
                 method === PaymentMethod.BOTH ? '선불/후불' : method}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Card Form Filter */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3">카드 형태</h4>
        <div className="space-y-2">
          {Object.values(CardForm).map((form) => (
            <label key={form} className="flex items-center">
              <input
                type="checkbox"
                checked={filter.form?.includes(form) || false}
                onChange={(e) => handleFormChange(form, e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">
                {form === CardForm.PHYSICAL ? '실물카드' :
                 form === CardForm.MOBILE ? '모바일카드' :
                 form === CardForm.BOTH ? '실물/모바일' : form}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Annual Fee Filter */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3">최대 연회비</h4>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="annualFee"
              checked={filter.maxAnnualFee === 0}
              onChange={() => handleAnnualFeeChange(0)}
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">무료</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="annualFee"
              checked={filter.maxAnnualFee === 50000}
              onChange={() => handleAnnualFeeChange(50000)}
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">5만원 이하</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="annualFee"
              checked={filter.maxAnnualFee === 100000}
              onChange={() => handleAnnualFeeChange(100000)}
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">10만원 이하</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="annualFee"
              checked={filter.maxAnnualFee === undefined}
              onChange={() => handleAnnualFeeChange(undefined)}
              className="text-blue-600 focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-700">제한 없음</span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default FilterOptions