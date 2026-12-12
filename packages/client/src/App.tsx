import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { routes } from './router'
import { UiKitProvider } from './components/UiKitProvider'
import './index.scss'

const router = createBrowserRouter(routes)

const App = () => {
  return (
    <UiKitProvider>
      <RouterProvider router={router} />
    </UiKitProvider>
  )
}

export default App
