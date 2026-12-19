import './client.d'

export const SERVER_HOST =
  typeof window === 'undefined'
    ? __INTERNAL_SERVER_URL__
    : __EXTERNAL_SERVER_URL__

export const PRAKTIKUM_API_URL =
  typeof window === 'undefined' ? 'https://ya-praktikum.tech/api/v2' : '/api/v2'
