import { createContext, useContext, useMemo, useState } from 'react'
import { ConfigProvider, theme } from 'antd'
import type { ThemeContextValue, UiKitProviderProps } from './types'

const ThemeContext = createContext<ThemeContextValue | null>(null)

const readColor = (name: string) =>
  getComputedStyle(document.documentElement)
    .getPropertyValue(`--color-${name}`)
    .trim()

export const UiKitProvider = ({ children }: UiKitProviderProps) => {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('theme-dark')
  )

  const toggleTheme = () => {
    const next = !isDark
    const root = document.documentElement

    root.classList.toggle('theme-dark', next)
    root.classList.toggle('theme-light', !next)
    setIsDark(next)
  }

  const antdTheme = useMemo(
    () => ({
      algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
      token: {
        colorPrimary: readColor('primary'),
        colorPrimaryHover: readColor('hover'),
        colorPrimaryActive: readColor('accent'),

        colorBgLayout: readColor('bg'),
        colorBgContainer: readColor('surface'),
        colorBgElevated: readColor('surface'),

        colorText: readColor('text'),
        colorTextSecondary: readColor('muted'),
        colorBorder: readColor('border'),
        colorSplit: readColor('border'),

        colorSuccess: readColor('success'),
        colorWarning: readColor('warning'),
        colorError: readColor('error'),
        colorErrorBg: readColor('error-bg'),

        fontFamily: "'Inter', sans-serif",
      },
    }),
    [isDark]
  )

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <ConfigProvider theme={antdTheme}>{children}</ConfigProvider>
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const value = useContext(ThemeContext)

  if (!value) {
    throw new Error('useTheme is used outside UiKitProvider')
  }

  return value
}
