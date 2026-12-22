import axios from 'axios'

export const API_URL =
  import.meta.env.DEV && typeof window !== 'undefined'
    ? '/api/v2'
    : 'https://ya-praktikum.tech/api/v2'

export const http = axios.create({
  baseURL: API_URL,
  withCredentials: true,
})

export const getAvatarUrl = (avatarPath: string | null) => {
  return avatarPath ? `${API_URL}/resources${avatarPath}` : null
}

const ERROR_MESSAGES: Record<string, string> = {
  'Not found': 'Пользователь не найден',
  'Login or password is incorrect': 'Неверный логин или пароль',
  'User already in system': 'Пользователь уже авторизован',
  'Login already exists': 'Такой логин уже занят',
  'Email already exists': 'Такой email уже занят',
  'Cookie is not valid':
    'Устаревшая сессия. Обнови страницу и отправь форму снова',
  'Password is incorrect': 'Неверный текущий пароль',
  'Bad Request': 'Некорректные данные. Проверь формат и размер файла',
}

const formatErrorMessage = (rawMessage: string): string =>
  ERROR_MESSAGES[rawMessage] || rawMessage

export const getApiErrorMessage = (
  error: unknown,
  fallbackMessage = 'Ошибка запроса'
): string => {
  if (axios.isAxiosError(error)) {
    const reason = error.response?.data?.reason
    if (typeof reason === 'string' && reason) {
      return formatErrorMessage(reason)
    }

    return fallbackMessage
  }

  return error instanceof Error ? error.message : fallbackMessage
}
