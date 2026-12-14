import { render, screen } from '@testing-library/react'
import App from './App'

test('Отображает главную страницу', () => {
  render(<App />)

  expect(
    screen.getByRole('button', {
      name: 'Проверка подключения Ant Design (кнопка)',
    })
  ).toBeDefined()
})
