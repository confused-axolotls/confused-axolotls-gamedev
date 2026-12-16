import type { RouteObject } from 'react-router-dom'
import { DefaultLayout } from '@/layouts/DefaultLayout'
import { MainPage } from '@/pages/MainPage'
import { UserProfilePage } from '@/pages/UserProfilePage/UserProfilePage'

export const routes: RouteObject[] = [
  {
    Component: DefaultLayout,
    children: [
      { index: true, Component: MainPage },
      { path: '/profile', Component: UserProfilePage },
    ],
  },
]
