import { useState, useRef, ChangeEvent } from 'react'
import classes from '../../UserProfilePage.module.scss'
import { useUpdateAvatar } from '@/hooks/useUpdateProfile'
import { Switch } from 'antd'
import ProfileImg from '@/assets/icons/profile.svg'

export const UserInfoCard = () => {
  const { updateAvatar, isAvatarLoading } = useUpdateAvatar()

  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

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

  const avatarSrc = avatarUrl || ProfileImg

  return (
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
  )
}
