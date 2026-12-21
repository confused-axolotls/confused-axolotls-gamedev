import { useEffect } from 'react'
import { RootState, useDispatch, useSelector } from '@/store'
import { clearUserError, signInThunk } from '@/slices/userSlice'
import { SignInRequest } from '@/api/authApi'

export const useSignIn = () => {
  const dispatch = useDispatch()
  const isLoading = useSelector((state: RootState) => state.user.isLoading)
  const error = useSelector((state: RootState) => state.user.error)

  useEffect(() => {
    return () => {
      dispatch(clearUserError())
    }
  }, [dispatch])

  const handleFinish = async (values: SignInRequest) => {
    await dispatch(signInThunk(values))
  }

  return {
    isLoading,
    error,
    handleFinish,
  }
}
