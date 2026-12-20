import type { RouteObject } from 'react-router-dom'
import { DefaultLayout } from '@/layouts/DefaultLayout'
import { MainPage } from '@/pages/MainPage'
import { GamePage } from '@/pages/GamePage'

export const routes: RouteObject[] = [
  {
    Component: DefaultLayout,
    children: [{ index: true, Component: MainPage }],
  },
  {
    path: '/game',
    Component: GamePage,
  },
]
