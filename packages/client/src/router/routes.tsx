import type { RouteObject } from 'react-router-dom'
import { DefaultLayout } from '@/layouts/DefaultLayout'
import { MainPage } from '@/pages/MainPage'
import { SignUpPage } from '@/pages/SignUpPage'

export const routes: RouteObject[] = [
  {
    Component: DefaultLayout,
    children: [
      { index: true, Component: MainPage },
      { path: 'sign-up', Component: SignUpPage },
    ],
  },
]
