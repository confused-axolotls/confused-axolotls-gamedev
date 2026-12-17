import { PRAKTIKUM_API_URL } from '@/constants'

export interface SignUpRequest {
  first_name: string
  second_name: string
  login: string
  email: string
  password: string
  phone: string
}

export interface User {
  id: number
  first_name: string
  second_name: string
  display_name: string | null
  login: string
  email: string
  phone: string
  avatar: string | null
}

const ERROR_MESSAGES: Record<string, string> = {
  'Login already exists': 'Такой логин уже занят',
  'Email already exists': 'Такой email уже занят',
  'User already in system': 'Пользователь уже авторизован',
  'Cookie is not valid':
    'Устаревшая сессия. Обнови страницу и отправь форму снова',
  'Not found':
    'Не удалось войти после регистрации. Перезапусти dev-сервер и попробуй снова',
}

const formatErrorMessage = (rawMessage: string): string =>
  ERROR_MESSAGES[rawMessage] || rawMessage

const request = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const response = await fetch(`${PRAKTIKUM_API_URL}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!response.ok) {
    let message = 'Ошибка запроса'
    try {
      const errorData = await response.json()
      if (errorData?.reason) {
        message = formatErrorMessage(errorData.reason)
      }
    } catch {
      message = formatErrorMessage(response.statusText || message)
    }
    throw new Error(message)
  }

  const text = await response.text()
  return (text ? JSON.parse(text) : undefined) as T
}

export const authApi = {
  resetSession: async () => {
    try {
      await fetch(`${PRAKTIKUM_API_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      })
    } catch {
      return
    }
  },

  signUp: (data: SignUpRequest) =>
    request<void>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getUser: () => request<User>('/auth/user'),
}
