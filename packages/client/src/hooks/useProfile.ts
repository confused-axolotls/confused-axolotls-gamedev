import { useState } from 'react'
import { useDispatch, useSelector } from '@/store'
import { logoutThunk } from '@/slices/userSlice'
import { userApi, PasswordData } from '@/api/userAPI'
import { getAvatarUrl } from '@/api/http'

export type RequestState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success' }
  | { status: 'error'; message: string }

export interface UserProfile {
  name: string
  username: string
  email: string
  phone: string
  avatar: string | null
}

export const useProfile = () => {
  const dispatch = useDispatch()
  const isLoggingOut = useSelector(state => state.user.isLoading)
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Иван Иванов',
    username: '@someID',
    email: 'ivan@example.com',
    phone: '+7 999 000-00-00',
    avatar: null,
  })

  const [avatarState, setAvatarState] = useState<RequestState>({
    status: 'idle',
  })
  const [passwordState, setPasswordState] = useState<RequestState>({
    status: 'idle',
  })

  const updateAvatar = async (file: File) => {
    const formData = new FormData()
    formData.append('avatar', file)
    setAvatarState({ status: 'loading' })

    try {
      const updatedUser = await userApi.updateAvatar(formData)
      const newAvatarUrl = getAvatarUrl(updatedUser.avatar)

      setProfile(prev => ({ ...prev, avatar: newAvatarUrl }))
      setAvatarState({ status: 'success' })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Не удалось загрузить аватар'
      setAvatarState({ status: 'error', message })
    }
  }

  const updatePassword = async (data: PasswordData) => {
    setPasswordState({ status: 'loading' })

    try {
      await userApi.updatePassword(data)
      setPasswordState({ status: 'success' })
      return true
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Ошибка при смене пароля'
      setPasswordState({ status: 'error', message })
      return false
    }
  }

  const logout = () => dispatch(logoutThunk()).unwrap()

  return {
    profile,
    avatarState,
    passwordState,
    isLoggingOut,
    updateAvatar,
    updatePassword,
    logout,
  }
}
