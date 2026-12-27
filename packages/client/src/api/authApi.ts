import { http, getApiErrorMessage } from './http'
import { UserResponse } from './userAPI'

export interface SignInRequest {
  login: string
  password: string
}

export interface SignUpRequest {
  first_name: string
  second_name: string
  login: string
  email: string
  password: string
  phone: string
}

export const authApi = {
  resetSession: async (): Promise<void> => {
    try {
      await http.post('/auth/logout')
    } catch {
      throw new Error('Ошибка при завершении сессии')
    }
  },

  signIn: async (data: SignInRequest): Promise<void> => {
    try {
      await http.post('/auth/signin', data)
    } catch (error) {
      throw new Error(getApiErrorMessage(error, 'Не удалось войти в систему'))
    }
  },

  signUp: async (data: SignUpRequest): Promise<void> => {
    try {
      await http.post('/auth/signup', data)
    } catch (error) {
      throw new Error(
        getApiErrorMessage(error, 'Не удалось зарегистрироваться')
      )
    }
  },

  getUser: async (): Promise<UserResponse> => {
    try {
      const response = await http.get<UserResponse>('/auth/user')
      return response.data
    } catch (error) {
      throw new Error(
        getApiErrorMessage(error, 'Не удалось загрузить данные пользователя')
      )
    }
  },
}
