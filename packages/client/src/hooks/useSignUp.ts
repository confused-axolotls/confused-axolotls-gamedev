import { useEffect } from 'react'
import { RootState, useDispatch, useSelector } from '@/store'
import { authApi, SignUpRequest } from '@/api/authApi'
import { clearUserError, signUpThunk } from '@/slices/userSlice'

export const useSignUp = () => {
  const dispatch = useDispatch()
  const isLoading = useSelector((state: RootState) => state.user.isLoading)
  const error = useSelector((state: RootState) => state.user.error)

  useEffect(() => {
    void authApi.resetSession()

    return () => {
      dispatch(clearUserError())
    }
  }, [dispatch])

  const handleFinish = async (values: SignUpRequest) => {
    await authApi.resetSession()
    await dispatch(signUpThunk(values))
  }

  return {
    isLoading,
    error,
    handleFinish,
  }
}
