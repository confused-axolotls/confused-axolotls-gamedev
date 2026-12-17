import { render, screen } from '@testing-library/react'
import App from './App'

const mockUser = {
  id: 1,
  first_name: 'Ivan',
  second_name: 'Ivanov',
  display_name: 'Ivan',
  login: 'ivan_test',
  email: 'ivan@test.ru',
  phone: '+79991234567',
  avatar: null,
}

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      text: () => Promise.resolve(JSON.stringify(mockUser)),
    })
  ) as jest.Mock
})

afterEach(() => {
  jest.restoreAllMocks()
})

test('Отображает заголовок и кнопку игры на главной странице', async () => {
  render(<App />)

  expect(
    await screen.findByRole('heading', {
      level: 1,
      name: 'Твоя следующая игровая сессия',
    })
  ).toBeDefined()
  expect(await screen.findByRole('button', { name: /^Играть$/ })).toBeDefined()
})
