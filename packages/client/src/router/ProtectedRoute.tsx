import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { Spin } from 'antd'
import { useDispatch, useSelector } from '@/store'
import {
  fetchUserThunk,
  selectUser,
  selectUserInitialized,
} from '@/slices/userSlice'

const PUBLIC_PATHS = ['/sign-in', '/sign-up']

export const ProtectedRoute = () => {
  const dispatch = useDispatch()
  const location = useLocation()
  const user = useSelector(selectUser)
  const isInitialized = useSelector(selectUserInitialized)

  useEffect(() => {
    if (!isInitialized) {
      dispatch(fetchUserThunk())
    }
  }, [dispatch, isInitialized])

  if (!isInitialized) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
        }}>
        <Spin size="large" />
      </div>
    )
  }

  const isPublicPath = PUBLIC_PATHS.includes(location.pathname)

  if (!user && !isPublicPath) {
    return <Navigate to="/sign-in" state={{ from: location }} replace />
  }

  if (user && isPublicPath) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
