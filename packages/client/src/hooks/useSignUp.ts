import { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch } from '@/store'
import { authApi, SignUpRequest } from '@/api/authAPI'
import { fetchUserThunk } from '@/slices/userSlice'

const COOKIE_ERROR_MESSAGE =
  'Устаревшая сессия. Обнови страницу и отправь форму снова'

const PROFILE_LOAD_ERROR =
  'Аккаунт создан, но не удалось загрузить профиль. Повторите загрузку.'

const isCookieInvalidError = (error: unknown) =>
  error instanceof Error && error.message === COOKIE_ERROR_MESSAGE

export const useSignUp = () => {
  const dispatch = useDispatch()
  const isMounted = useRef(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [needsProfileRetry, setNeedsProfileRetry] = useState(false)

  useEffect(() => {
    isMounted.current = true

    return () => {
      isMounted.current = false
    }
  }, [])

  const finishSubmit = useCallback((submitting: boolean) => {
    if (isMounted.current) {
      setIsSubmitting(submitting)
    }
  }, [])

  const signUpWithCookieRetry = async (values: SignUpRequest) => {
    try {
      await authApi.signUp(values)
    } catch (signupError) {
      if (!isCookieInvalidError(signupError)) {
        throw signupError
      }
      await authApi.resetSession()
      await authApi.signUp(values)
    }
  }

  const loadProfile = useCallback(async () => {
    const result = await dispatch(fetchUserThunk())

    if (fetchUserThunk.fulfilled.match(result)) {
      if (isMounted.current) {
        setError(null)
        setNeedsProfileRetry(false)
      }
      return true
    }

    if (isMounted.current) {
      setError(PROFILE_LOAD_ERROR)
      setNeedsProfileRetry(true)
    }

    return false
  }, [dispatch])

  const handleFinish = async (values: SignUpRequest) => {
    if (isMounted.current) {
      setError(null)
      setNeedsProfileRetry(false)
      setIsSubmitting(true)
    }

    try {
      await signUpWithCookieRetry(values)
      await loadProfile()
    } catch (signupError) {
      if (!isMounted.current) {
        return
      }

      const message =
        signupError instanceof Error
          ? signupError.message
          : 'Ошибка регистрации'
      setError(message)
      setNeedsProfileRetry(false)
    } finally {
      finishSubmit(false)
    }
  }

  const retryLoadProfile = async () => {
    if (isMounted.current) {
      setError(null)
      setIsSubmitting(true)
    }

    try {
      await loadProfile()
    } catch {
      if (isMounted.current) {
        setError(PROFILE_LOAD_ERROR)
        setNeedsProfileRetry(true)
      }
    } finally {
      finishSubmit(false)
    }
  }

  return {
    isLoading: isSubmitting,
    error,
    needsProfileRetry,
    handleFinish,
    retryLoadProfile,
  }
}
