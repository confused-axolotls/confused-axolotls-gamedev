import { http, getApiErrorMessage } from './http'

export interface UserResponse {
  id: number
  first_name: string
  second_name: string
  display_name: string
  login: string
  email: string
  phone: string
  avatar: string | null
}

export interface PasswordData {
  oldPassword: string
  newPassword: string
}

export const userApi = {
  updateAvatar: async (data: FormData): Promise<UserResponse> => {
    try {
      const response = await http.put<UserResponse>(
        '/user/profile/avatar',
        data
      )
      return response.data
    } catch (error) {
      throw new Error(getApiErrorMessage(error, 'Не удалось загрузить аватар'))
    }
  },

  updatePassword: async (data: PasswordData): Promise<string> => {
    try {
      const response = await http.put<string>('/user/password', data)
      return response.data
    } catch (error) {
      throw new Error(getApiErrorMessage(error, 'Не удалось изменить пароль'))
    }
  },
}
