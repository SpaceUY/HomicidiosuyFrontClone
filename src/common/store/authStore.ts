import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  isAdmin: boolean
  email: string | null
  loginAsAdmin: (email: string) => void
  logout: () => void
}

// NOTE: Test-only, non-secure login. Do not use in production.
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAdmin: false,
      email: null,
      loginAsAdmin: (email) => set({ isAdmin: true, email }),
      logout: () => set({ isAdmin: false, email: null }),
    }),
    {
      name: 'auth-admin',
    },
  ),
)
