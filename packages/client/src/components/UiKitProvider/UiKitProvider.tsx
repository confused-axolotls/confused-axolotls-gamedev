import { ConfigProvider, theme } from 'antd'
import type { UiKitProviderProps } from './types'

export const UiKitProvider = ({ children }: UiKitProviderProps) => {
  const root = document.documentElement
  const styles = getComputedStyle(root)
  const isDark = root.classList.contains('theme-dark')

  const color = (name: string) =>
    styles.getPropertyValue(`--color-${name}`).trim()

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: color('primary'),
          colorPrimaryHover: color('hover'),
          colorPrimaryActive: color('accent'),

          colorBgLayout: color('bg'),
          colorBgContainer: color('surface'),
          colorBgElevated: color('surface'),

          colorText: color('text'),
          colorTextSecondary: color('muted'),
          colorBorder: color('border'),

          colorSuccess: color('success'),
          colorWarning: color('warning'),
          colorError: color('error'),

          fontFamily: "'Inter', sans-serif",
        },
      }}>
      {children}
    </ConfigProvider>
  )
}
