import { message } from 'antd'
import { UserInfoCard } from './sections/UserCard/UserInfoCard'
import { UserPasswordCard } from './sections/UserCard/UserPasswordCard'
import { useProfile } from '@/hooks/useProfile'
import classes from './UserProfilePage.module.scss'

export const UserProfilePage = () => {
  const [messageApi, contextHolder] = message.useMessage()

  const {
    profile,
    avatarState,
    passwordState,
    isLoggingOut,
    updateAvatar,
    updatePassword,
    logout,
  } = useProfile()

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      const text =
        typeof error === 'string' ? error : 'Не удалось завершить сессию'

      messageApi.error(text)
    }
  }
  return (
    <main className={classes.profile}>
      {contextHolder}
      <hgroup className={classes.header__group}>
        <p className={classes.header__eyebrow}>Аккаунт</p>
        <h1 className={classes.header__title}>Профиль</h1>
        <p className={classes.header__subtitle}>
          Личные данные, безопасность и оформление
        </p>
      </hgroup>

      <div className={classes.userGroup}>
        <UserInfoCard
          profile={profile}
          state={avatarState}
          isLoggingOut={isLoggingOut}
          onUpdateAvatar={updateAvatar}
          onLogout={handleLogout}
        />
        <UserPasswordCard
          state={passwordState}
          onUpdatePassword={updatePassword}
        />
      </div>
    </main>
  )
}
