import { UserInfoCard } from './sections/UserCard/UserInfoCard'
import { UserPasswordCard } from './sections/UserCard/UserPasswordCard'
import { useProfile } from '@/hooks/useProfile'
import classes from './UserProfilePage.module.scss'

export const UserProfilePage = () => {
  const { profile, avatarState, passwordState, updateAvatar, updatePassword } =
    useProfile()

  return (
    <main className={classes.profile}>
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
          onUpdateAvatar={updateAvatar}
        />
        <UserPasswordCard
          state={passwordState}
          onUpdatePassword={updatePassword}
        />
      </div>
    </main>
  )
}
