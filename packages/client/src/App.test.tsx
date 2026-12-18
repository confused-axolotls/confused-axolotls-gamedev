import { render, screen } from '@testing-library/react'
import { http } from '@/api/http'
import App from './App'

jest.mock('@/api/http', () => ({
  API_URL: 'https://ya-praktikum.tech',
  getAvatarUrl: jest.fn(() => null),
  http: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  },
}))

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
  jest.mocked(http.get).mockResolvedValue({ data: mockUser })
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
