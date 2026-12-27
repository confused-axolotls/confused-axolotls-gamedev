import { useEffect } from 'react'
import { Outlet, type RouteObject } from 'react-router-dom'
import { Spin } from 'antd'
// Layouts
import { DefaultLayout } from '@/layouts/DefaultLayout'
// Страницы
import { MainPage } from '@/pages/MainPage'
import { SignInPage } from '@/pages/SignInPage'
import { SignUpPage } from '@/pages/SignUpPage'
import { UserProfilePage } from '@/pages/UserProfilePage/UserProfilePage'
import { GameStartPage } from '@/pages/GameStartPage'
import { Error400 } from '@/pages/Error400'
import { Error404 } from '@/pages/Error404'
// Логика + store
import { RootState, useDispatch, useSelector } from '@/store'
import { fetchUserThunk } from '@/slices/userSlice'
import { ProtectedRoute } from './ProtectedRoute'
import { GuestRoute } from './GuestRoute'
import { GamePage } from '@/pages/GamePage'
import {
  ForumLayout,
  ForumNewTopicPage,
  ForumTopicPage,
  ForumTopicsPage,
} from '@/pages/Forum'

const AuthInitializer = () => {
  const dispatch = useDispatch()
  const isInitialized = useSelector(
    (state: RootState) => state.user.isInitialized
  )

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

  return <Outlet />
}

export const routes: RouteObject[] = [
  {
    Component: AuthInitializer,
    children: [
      {
        Component: DefaultLayout,
        children: [
          { index: true, Component: MainPage },
          { path: '400', Component: Error400 },
          {
            Component: GuestRoute,
            children: [
              { path: 'sign-in', Component: SignInPage },
              { path: 'sign-up', Component: SignUpPage },
            ],
          },
          {
            Component: ProtectedRoute,
            children: [
              { path: 'profile', Component: UserProfilePage },
              { path: 'game', Component: GameStartPage },
              {
                path: 'forum',
                Component: ForumLayout,
                children: [
                  { index: true, Component: ForumTopicsPage },
                  { path: 'new', Component: ForumNewTopicPage },
                  { path: ':topicId', Component: ForumTopicPage },
                ],
              },
            ],
          },
          { path: '*', Component: Error404 },
        ],
      },
      {
        Component: ProtectedRoute,
        children: [
          {
            path: 'game-playground',
            Component: GamePage,
          },
        ],
      },
    ],
  },
]
