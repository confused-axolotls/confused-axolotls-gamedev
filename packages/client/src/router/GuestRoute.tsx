import { Navigate, Outlet } from 'react-router-dom'
import { useSelector } from '@/store'
import { selectUser } from '@/slices/userSlice'

export const GuestRoute = () => {
  const user = useSelector(selectUser)

  if (user) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
