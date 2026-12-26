import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from '@/store'
import { logoutThunk } from '@/slices/userSlice'
import { userApi, PasswordData, UserResponse } from '@/api/userAPI'
import { authApi } from '@/api/authApi'
import { getAvatarUrl } from '@/api/http'

export const ALLOWED_AVATAR_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
]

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

const mapUserToProfile = (user: UserResponse): UserProfile => {
  const fullName = `${user.first_name ?? ''} ${user.second_name ?? ''}`.trim()

  return {
    name: fullName || user.display_name || user.login || 'Пользователь',
    username: user.login ? `@${user.login}` : '',
    email: user.email || '',
    phone: user.phone || '',
    avatar: user.avatar ? getAvatarUrl(user.avatar) : null,
  }
}

export const useProfile = () => {
  const dispatch = useDispatch()
  const isLoggingOut = useSelector(state => state.user.isLoading)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [profileState, setProfileState] = useState<RequestState>({
    status: 'loading',
  })

  const [avatarState, setAvatarState] = useState<RequestState>({
    status: 'idle',
  })
  const [passwordState, setPasswordState] = useState<RequestState>({
    status: 'idle',
  })

  useEffect(() => {
    let isMounted = true

    const fetchUser = async () => {
      setProfileState({ status: 'loading' })

      try {
        const user = await authApi.getUser()
        if (!isMounted) return

        setProfile(mapUserToProfile(user))
        setProfileState({ status: 'success' })
      } catch (error) {
        if (!isMounted) return
        const message =
          error instanceof Error
            ? error.message
            : 'Не удалось загрузить данные профиля'
        setProfileState({ status: 'error', message })
      }
    }

    fetchUser()

    return () => {
      isMounted = false
    }
  }, [])

  const updateAvatar = async (file: File) => {
    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      setAvatarState({
        status: 'error',
        message: 'Можно загрузить только изображение (JPEG, PNG, GIF или WEBP)',
      })
      return
    }

    const formData = new FormData()
    formData.append('avatar', file)
    setAvatarState({ status: 'loading' })

    try {
      const updatedUser = await userApi.updateAvatar(formData)
      setProfile(mapUserToProfile(updatedUser))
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
    profileState,
    avatarState,
    passwordState,
    isLoggingOut,
    updateAvatar,
    updatePassword,
    logout,
  }
}
