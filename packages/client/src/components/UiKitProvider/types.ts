import type { ReactNode } from 'react'

export interface UiKitProviderProps {
  children: ReactNode
}

export interface ThemeContextValue {
  isDark: boolean
  toggleTheme: () => void
}
