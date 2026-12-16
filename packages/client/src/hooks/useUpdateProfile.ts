import { useState } from 'react'
import { userApi, PasswordData } from '@/api/userAPI'
import { getAvatarUrl } from '@/api/http'

export const useUpdateAvatar = () => {
  const [isAvatarLoading, setIsAvatarLoading] = useState(false)

  const updateAvatar = async (file: File) => {
    const formData = new FormData()
    formData.append('avatar', file)

    setIsAvatarLoading(true)
    try {
      const updatedUser = await userApi.updateAvatar(formData)
      console.log('Аватар успешно обновлен')
      return getAvatarUrl(updatedUser.avatar)
    } catch {
      console.log('Не удалось загрузить аватар')
      return null
    } finally {
      setIsAvatarLoading(false)
    }
  }

  return { updateAvatar, isAvatarLoading }
}

export const useUpdatePassword = () => {
  const [isPasswordLoading, setIsPasswordLoading] = useState(false)

  const updatePassword = async (data: PasswordData) => {
    setIsPasswordLoading(true)
    try {
      await userApi.updatePassword(data)
      console.log('Пароль успешно изменен')
      return true
    } catch {
      console.log('Ошибка при смене пароля')
      return false
    } finally {
      setIsPasswordLoading(false)
    }
  }

  return { updatePassword, isPasswordLoading }
}
