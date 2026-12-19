import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { store } from '@/store'
import { routes } from './router'
import { UiKitProvider } from './components/UiKitProvider'
import './index.scss'

const router = createBrowserRouter(routes)

const App = () => {
  return (
    <Provider store={store}>
      <UiKitProvider>
        <RouterProvider router={router} />
      </UiKitProvider>
    </Provider>
  )
}

export default App
