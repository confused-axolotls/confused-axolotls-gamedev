import { useState, FormEvent } from 'react'
import { useUpdatePassword } from '@/hooks/useUpdateProfile'
import classes from '../../UserProfilePage.module.scss'

export const UserPasswordCard = () => {
  const { updatePassword, isPasswordLoading } = useUpdatePassword()

  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const handlePasswordSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!oldPassword || newPassword.length < 8) return

    const isSuccess = await updatePassword({ oldPassword, newPassword })
    if (isSuccess) {
      setOldPassword('')
      setNewPassword('')
    }
  }

  return (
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
  )
}
