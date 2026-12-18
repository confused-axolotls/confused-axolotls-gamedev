import type { RouteObject } from 'react-router-dom'
import { DefaultLayout } from '@/layouts/DefaultLayout'
import { MainPage } from '@/pages/MainPage'
import { SignInPage } from '@/pages/SignInPage'
import { UserProfilePage } from '@/pages/UserProfilePage/UserProfilePage'
import { ProtectedRoute } from './ProtectedRoute'

export const routes: RouteObject[] = [
  {
    Component: ProtectedRoute,
    children: [
      {
        Component: DefaultLayout,
        children: [
          { index: true, Component: MainPage },
          { path: 'sign-in', Component: SignInPage },
          { path: '/profile', Component: UserProfilePage },
        ],
      },
    ],
  },
]
