import React from 'react'

interface Option {
  value: string
  label: string
  description?: string
}

interface CheckboxGroupProps {
  label: string
  description?: string
  options: Option[]
  value: string[]
  onChange: (value: string[]) => void
  error?: string
  required?: boolean
  maxSelection?: number
  disabled?: boolean
}

const CheckboxGroup: React.FC<CheckboxGroupProps> = ({
  label,
  description,
  options,
  value,
  onChange,
  error,
  required = false,
  maxSelection,
  disabled = false
}) => {
  const handleOptionChange = (optionValue: string, checked: boolean) => {
    if (checked) {
      // Add option if not at max selection
      if (!maxSelection || value.length < maxSelection) {
        onChange([...value, optionValue])
      }
    } else {
      // Remove option
      onChange(value.filter(v => v !== optionValue))
    }
  }

  const isOptionDisabled = (optionValue: string) => {
    if (disabled) return true
    if (!maxSelection) return false
    
    // If option is already selected, it can be unchecked
    if (value.includes(optionValue)) return false
    
    // If max selection reached, disable unselected options
    return value.length >= maxSelection
  }

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        {description && (
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        )}
        {maxSelection && (
          <p className="text-xs text-gray-500 mt-1">
            선택됨: {value.length}/{maxSelection}
          </p>
        )}
      </div>

      <div className="space-y-3">
        {options.map((option) => {
          const isChecked = value.includes(option.value)
          const isDisabled = isOptionDisabled(option.value)
          
          return (
            <label
              key={option.value}
              className={`
                flex items-start space-x-3 p-4 border rounded-lg cursor-pointer
                transition-colors duration-200
                ${isChecked 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
                }
                ${isDisabled 
                  ? 'opacity-50 cursor-not-allowed' 
                  : ''
                }
              `}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={(e) => handleOptionChange(option.value, e.target.checked)}
                disabled={isDisabled}
                className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900">
                  {option.label}
                </div>
                {option.description && (
                  <div className="text-xs text-gray-600 mt-1">
                    {option.description}
                  </div>
                )}
              </div>
            </label>
          )
        })}
      </div>

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export default CheckboxGroup