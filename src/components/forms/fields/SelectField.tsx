import React from 'react'

interface Option {
  value: string
  label: string
}

interface SelectFieldProps {
  label: string
  placeholder?: string
  options: Option[]
  value?: string
  onChange: (value: string) => void
  error?: string
  required?: boolean
  disabled?: boolean
}

const SelectField: React.FC<SelectFieldProps> = ({
  label,
  placeholder,
  options,
  value,
  onChange,
  error,
  required = false,
  disabled = false
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      <select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`
          w-full px-4 py-3 text-base border rounded-lg
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500
          disabled:bg-gray-100 disabled:cursor-not-allowed
          ${error 
            ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
            : 'border-gray-300'
          }
        `}
      >
        <option value="" disabled>
          {placeholder || `${label}을 선택해주세요`}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

export default SelectField