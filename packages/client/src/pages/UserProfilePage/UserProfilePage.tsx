import { useRef, useState, ChangeEvent, FormEvent } from 'react'
import { Switch } from 'antd'
import { useUpdateAvatar, useUpdatePassword } from '@/hooks/useUpdateProfile'
import classes from './UserProfilePage.module.scss'
import ProfileImg from '@/assets/icons/profile.svg'

export const UserProfilePage = () => {
  const { updateAvatar, isAvatarLoading } = useUpdateAvatar()
  const { updatePassword, isPasswordLoading } = useUpdatePassword()

  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const handleAvatarButtonClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const newAvatarUrl = await updateAvatar(file)
    if (newAvatarUrl) {
      setAvatarUrl(newAvatarUrl)
    }
    e.target.value = ''
  }

  const handlePasswordSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!oldPassword || newPassword.length < 8) return

    const isSuccess = await updatePassword({ oldPassword, newPassword })
    if (isSuccess) {
      setOldPassword('')
      setNewPassword('')
    }
  }

  const avatarSrc = avatarUrl || ProfileImg

  return (
    <div className={classes.container}>
      <main className={classes.profile}>
        <hgroup className={classes.header__group}>
          <p className={classes.header__eyebrow}>Аккаунт</p>
          <h1 className={classes.header__title}>Профиль</h1>
          <p className={classes.header__subtitle}>
            Личные данные, безопасность и оформление
          </p>
        </hgroup>

        <div className={classes.userGroup}>
          <section className={classes.userCard}>
            <div className={classes.userCard__info}>
              <img
                className={classes.userCard__avatar}
                alt="Аватар: Иван Иванов"
                src={avatarSrc}
              />
              <div className={classes.userCard__details}>
                <h2 className={classes.userCard__name}>Иван Иванов</h2>
                <p className={classes.userCard__id}>@someID</p>
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/gif,image/webp"
              hidden
              onChange={handleFileChange}
            />

            <button
              type="button"
              disabled={isAvatarLoading}
              onClick={handleAvatarButtonClick}
              className={classes.userCard__avatarButton}>
              {isAvatarLoading ? 'Загрузка...' : 'Изменить аватар'}
            </button>
            <hr className={classes.userCard__divider} />

            <dl className={classes.contacts}>
              <div className={classes.contacts__item}>
                <dt className={classes.contacts__title}>Email</dt>
                <dd className={classes.contacts__value}>
                  <a
                    href="mailto:ivan@example.com"
                    className={classes.contacts__link}>
                    ivan@example.com
                  </a>
                </dd>
              </div>
              <div className={classes.contacts__item}>
                <dt className={classes.contacts__title}>Телефон</dt>
                <dd className={classes.contacts__value}>
                  <a href="tel:+79990000000" className={classes.contacts__link}>
                    +7 999 000-00-00
                  </a>
                </dd>
              </div>
            </dl>

            <div className={classes.darkMode}>
              <label
                htmlFor="user-dark-mode-switch"
                className={classes.darkMode__label}>
                Тёмная тема
              </label>
              <Switch
                id="user-dark-mode-switch"
                className={classes.darkMode__toggle}
              />
            </div>
          </section>

          <section className={classes.passwordCard}>
            <h2 className={classes.passwordCard__title}>Смена пароля</h2>
            <form
              onSubmit={handlePasswordSubmit}
              className={classes.passwordCard__form}>
              <label
                htmlFor="user-current-password"
                className={classes.passwordCard__label}>
                Текущий пароль
              </label>
              <input
                id="user-current-password"
                type="password"
                required
                value={oldPassword}
                onChange={e => setOldPassword(e.target.value)}
                placeholder="Введите пароль"
                className={classes.passwordCard__input}
              />
              <label
                htmlFor="user-new-password"
                className={classes.passwordCard__label}>
                Новый пароль
              </label>
              <input
                id="user-new-password"
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                placeholder="Минимум 8 символов"
                className={classes.passwordCard__input}
              />
              <button
                type="submit"
                disabled={isPasswordLoading}
                className={classes.passwordCard__saveButton}>
                {isPasswordLoading ? 'Сохранение...' : 'Сохранить пароль'}
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  )
}
