import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { RootState, useDispatch, useSelector } from '@/store'
import { clearUserError, signInThunk } from '@/slices/userSlice'
import { SignInRequest } from '@/api/authAPI'

export const useSignIn = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const isLoading = useSelector((state: RootState) => state.user.isLoading)
  const error = useSelector((state: RootState) => state.user.error)

  useEffect(() => {
    return () => {
      dispatch(clearUserError())
    }
  }, [dispatch])

  const handleFinish = async (values: SignInRequest) => {
    const result = await dispatch(signInThunk(values))
    if (signInThunk.fulfilled.match(result)) {
      const from =
        (location.state as { from?: { pathname?: string } } | null)?.from
          ?.pathname || '/'
      navigate(from, { replace: true })
    }
  }

  const goToSignUp = () => {
    navigate('/sign-up')
  }

  return {
    isLoading,
    error,
    handleFinish,
    goToSignUp,
  }
}
