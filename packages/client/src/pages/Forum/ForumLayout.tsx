import { Outlet } from 'react-router-dom'
import { ForumProvider } from './ForumContext'

export const ForumLayout = () => (
  <ForumProvider>
    <Outlet />
  </ForumProvider>
)
