import { PRAKTIKUM_API_URL } from '@/constants'

export interface SignInRequest {
  login: string
  password: string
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
  'Not found': 'Пользователь не найден',
  'Login or password is incorrect': 'Неверный логин или пароль',
  'User already in system': 'Пользователь уже авторизован',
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
  signIn: (data: SignInRequest) =>
    request<void>('/auth/signin', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getUser: () => request<User>('/auth/user'),
}
