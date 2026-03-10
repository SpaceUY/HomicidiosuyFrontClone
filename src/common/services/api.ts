import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/',
  timeout: 15_000,
})

// SECURITY NOTE: Token stored in localStorage is accessible to any JS on the page.
// An XSS vulnerability could expose it. Plan: migrate to httpOnly cookies when
// the backend supports it. Until then, keep a strict Content Security Policy.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      if (status === 401 || status === 403) {
        // Future: redirect to /login
        console.warn(`[API] ${status} — unauthorized`)
      }
    }
    return Promise.reject(error)
  },
)
