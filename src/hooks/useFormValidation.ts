import { useState, useCallback, useEffect } from 'react'
import { FieldValues, FieldPath, UseFormWatch, UseFormSetError, UseFormClearErrors } from 'react-hook-form'

interface ValidationRule<T = any> {
  validate: (value: T) => boolean | string
  message: string
  debounceMs?: number
}

interface FieldValidation {
  rules: ValidationRule[]
  isValid: boolean
  error: string | null
  isValidating: boolean
}

interface UseFormValidationOptions<T extends FieldValues> {
  watch: UseFormWatch<T>
  setError: UseFormSetError<T>
  clearErrors: UseFormClearErrors<T>
  mode?: 'onChange' | 'onBlur' | 'onSubmit'
  revalidateMode?: 'onChange' | 'onBlur' | 'onSubmit'
}

export const useFormValidation = <T extends FieldValues>(
  options: UseFormValidationOptions<T>
) => {
  const { watch, setError, clearErrors, mode = 'onChange', revalidateMode = 'onChange' } = options
  const [fieldValidations, setFieldValidations] = useState<Record<string, FieldValidation>>({})
  const [validationTimeouts, setValidationTimeouts] = useState<Record<string, NodeJS.Timeout>>({})

  const addFieldValidation = useCallback((
    fieldName: FieldPath<T>,
    rules: ValidationRule[]
  ) => {
    setFieldValidations(prev => ({
      ...prev,
      [fieldName]: {
        rules,
        isValid: true,
        error: null,
        isValidating: false
      }
    }))
  }, [])

  const validateField = useCallback(async (
    fieldName: FieldPath<T>,
    value: any,
    debounce = true
  ): Promise<boolean> => {
    const fieldValidation = fieldValidations[fieldName]
    if (!fieldValidation) return true

    // Clear existing timeout
    if (validationTimeouts[fieldName]) {
      clearTimeout(validationTimeouts[fieldName])
    }

    // Set validating state
    setFieldValidations(prev => ({
      ...prev,
      [fieldName]: {
        ...prev[fieldName],
        isValidating: true
      }
    }))

    const performValidation = async () => {
      let isValid = true
      let errorMessage: string | null = null

      for (const rule of fieldValidation.rules) {
        const result = rule.validate(value)
        if (result !== true) {
          isValid = false
          errorMessage = typeof result === 'string' ? result : rule.message
          break
        }
      }

      // Update field validation state
      setFieldValidations(prev => ({
        ...prev,
        [fieldName]: {
          ...prev[fieldName],
          isValid,
          error: errorMessage,
          isValidating: false
        }
      }))

      // Update form errors
      if (isValid) {
        clearErrors(fieldName)
      } else {
        setError(fieldName, {
          type: 'validation',
          message: errorMessage || 'Validation failed'
        })
      }

      return isValid
    }

    if (debounce) {
      const debounceMs = fieldValidation.rules.find(rule => rule.debounceMs)?.debounceMs || 300
      const timeout = setTimeout(performValidation, debounceMs)
      
      setValidationTimeouts(prev => ({
        ...prev,
        [fieldName]: timeout
      }))

      return new Promise(resolve => {
        setTimeout(async () => {
          const result = await performValidation()
          resolve(result)
        }, debounceMs)
      })
    } else {
      return performValidation()
    }
  }, [fieldValidations, validationTimeouts, setError, clearErrors])

  const validateAllFields = useCallback(async (): Promise<boolean> => {
    const fieldNames = Object.keys(fieldValidations) as FieldPath<T>[]
    const validationPromises = fieldNames.map(fieldName => {
      const value = watch(fieldName)
      return validateField(fieldName, value, false)
    })

    const results = await Promise.all(validationPromises)
    return results.every(result => result)
  }, [fieldValidations, watch, validateField])

  const getFieldValidation = useCallback((fieldName: FieldPath<T>) => {
    return fieldValidations[fieldName] || {
      rules: [],
      isValid: true,
      error: null,
      isValidating: false
    }
  }, [fieldValidations])

  const isFieldValid = useCallback((fieldName: FieldPath<T>) => {
    return getFieldValidation(fieldName).isValid
  }, [getFieldValidation])

  const isFieldValidating = useCallback((fieldName: FieldPath<T>) => {
    return getFieldValidation(fieldName).isValidating
  }, [getFieldValidation])

  const getFieldError = useCallback((fieldName: FieldPath<T>) => {
    return getFieldValidation(fieldName).error
  }, [getFieldValidation])

  // Watch for field changes and validate
  useEffect(() => {
    if (mode === 'onChange' || revalidateMode === 'onChange') {
      const subscription = watch((value, { name }) => {
        if (name && fieldValidations[name as FieldPath<T>]) {
          validateField(name as FieldPath<T>, value[name as FieldPath<T>])
        }
      })

      return () => subscription.unsubscribe()
    }
  }, [watch, fieldValidations, validateField, mode, revalidateMode])

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      Object.values(validationTimeouts).forEach(timeout => {
        clearTimeout(timeout)
      })
    }
  }, [validationTimeouts])

  return {
    addFieldValidation,
    validateField,
    validateAllFields,
    getFieldValidation,
    isFieldValid,
    isFieldValidating,
    getFieldError,
    fieldValidations
  }
}

// Common validation rules
export const validationRules = {
  required: (message = '필수 입력 항목입니다'): ValidationRule => ({
    validate: (value) => {
      if (Array.isArray(value)) return value.length > 0
      return value !== null && value !== undefined && value !== ''
    },
    message
  }),

  minLength: (min: number, message?: string): ValidationRule => ({
    validate: (value: string) => !value || value.length >= min,
    message: message || `최소 ${min}자 이상 입력해주세요`
  }),

  maxLength: (max: number, message?: string): ValidationRule => ({
    validate: (value: string) => !value || value.length <= max,
    message: message || `최대 ${max}자까지 입력 가능합니다`
  }),

  min: (min: number, message?: string): ValidationRule => ({
    validate: (value: number) => value == null || value >= min,
    message: message || `${min} 이상의 값을 입력해주세요`
  }),

  max: (max: number, message?: string): ValidationRule => ({
    validate: (value: number) => value == null || value <= max,
    message: message || `${max} 이하의 값을 입력해주세요`
  }),

  email: (message = '올바른 이메일 형식을 입력해주세요'): ValidationRule => ({
    validate: (value: string) => {
      if (!value) return true
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(value)
    },
    message
  }),

  phone: (message = '올바른 전화번호 형식을 입력해주세요'): ValidationRule => ({
    validate: (value: string) => {
      if (!value) return true
      const phoneRegex = /^01[0-9]-?[0-9]{4}-?[0-9]{4}$/
      return phoneRegex.test(value.replace(/[^0-9]/g, ''))
    },
    message
  }),

  custom: (validator: (value: any) => boolean | string, message: string): ValidationRule => ({
    validate: validator,
    message
  })
}