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
