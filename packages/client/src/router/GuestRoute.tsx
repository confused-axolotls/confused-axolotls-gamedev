import { Navigate, Outlet, useLocation, type Location } from 'react-router-dom'
import { useSelector } from '@/store'
import { selectUser } from '@/slices/userSlice'

export const GuestRoute = () => {
  const location = useLocation()
  const user = useSelector(selectUser)

  if (user) {
    const from = (location.state as { from?: Location } | null)?.from
    const target = from
      ? {
          pathname: from.pathname,
          search: from.search,
          hash: from.hash,
        }
      : '/'

    return <Navigate to={target} replace />
  }

  return <Outlet />
}
