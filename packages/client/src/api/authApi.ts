import axios from 'axios'
import { http } from './http'
import { UserResponse } from './userAPI'

export interface SignInRequest {
  login: string
  password: string
}

const ERROR_MESSAGES: Record<string, string> = {
  'Not found': 'Пользователь не найден',
  'Login or password is incorrect': 'Неверный логин или пароль',
  'User already in system': 'Пользователь уже авторизован',
}

const formatErrorMessage = (rawMessage: string): string =>
  ERROR_MESSAGES[rawMessage] || rawMessage

const getApiErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const reason = error.response?.data?.reason
    if (typeof reason === 'string' && reason) {
      return formatErrorMessage(reason)
    }
    return formatErrorMessage(error.message || 'Ошибка запроса')
  }

  return error instanceof Error ? error.message : 'Ошибка запроса'
}

export const authApi = {
  signIn: async (data: SignInRequest): Promise<void> => {
    try {
      await http.post('/auth/signin', data)
    } catch (error) {
      throw new Error(getApiErrorMessage(error))
    }
  },

  getUser: async (): Promise<UserResponse> => {
    try {
      const response = await http.get<UserResponse>('/auth/user')
      return response.data
    } catch (error) {
      throw new Error(getApiErrorMessage(error))
    }
  },
}
