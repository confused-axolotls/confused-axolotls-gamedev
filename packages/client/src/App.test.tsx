import { render, screen } from '@testing-library/react'
import App from './App'

test('Отображает заголовок и кнопку игры на главной странице', () => {
  render(<App />)

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: 'Твоя следующая игровая сессия',
    })
  ).toBeDefined()
  expect(
    screen.getByRole('button', { name: 'Играть', exact: true })
  ).toBeDefined()
})
