import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSelector } from '@/store'
import { selectUser } from '@/slices/userSlice'

export const ProtectedRoute = () => {
  const location = useLocation()
  const user = useSelector(selectUser)

  if (!user) {
    return <Navigate to="/sign-in" state={{ from: location }} replace />
  }

  return <Outlet />
}
