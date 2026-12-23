import { useState, useCallback, ChangeEvent, FocusEvent } from 'react'
import { validateField } from '../utils/validation'

export function useFormValidation<T extends Record<string, string>>(
  initialValues: T
) {
  const [values, setValues] = useState<T>(initialValues)

  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({})

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setValues(prev => ({ ...prev, [name]: value }))
  }, [])

  const handleBlur = useCallback((e: FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    const errorMessage = validateField(name, value)
    setErrors(prev => ({ ...prev, [name]: errorMessage }))
  }, [])

  const handleFocus = useCallback((e: FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    const errorMessage = validateField(name, value)
    setErrors(prev => ({ ...prev, [name]: errorMessage }))
  }, [])

  const validateForm = useCallback((): boolean => {
    const newErrors: Partial<Record<keyof T, string>> = {}
    let isValid = true

    ;(Object.keys(values) as Array<keyof T>).forEach(key => {
      const errorMessage = validateField(String(key), values[key])
      newErrors[key] = errorMessage

      if (errorMessage) {
        isValid = false
      }
    })

    setErrors(newErrors)
    return isValid
  }, [values])

  const resetForm = useCallback(
    (newValues: T = initialValues) => {
      setValues(newValues)
      setErrors({})
    },
    [initialValues]
  )

  return {
    values,
    errors,
    handleChange,
    handleBlur,
    handleFocus,
    validateForm,
    resetForm,
  }
}
