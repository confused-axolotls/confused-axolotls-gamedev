import { Switch } from 'antd'
import classes from './UserProfilePage.module.scss'

export const UserProfilePage = () => {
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
                src="https://placehold.co/400"
              />
              <div className={classes.userCard__details}>
                <h2 className={classes.userCard__name}>Иван Иванов</h2>
                <p className={classes.userCard__id}>@someID</p>
              </div>
            </div>

            <button type="button" className={classes.userCard__avatarButton}>
              Изменить аватар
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
            <form className={classes.passwordCard__form}>
              <label
                htmlFor="user-current-password"
                className={classes.passwordCard__label}>
                Текущий пароль
              </label>
              <input
                id="user-current-password"
                type="password"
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
                placeholder="Минимум 8 символов"
                className={classes.passwordCard__input}
              />
              <button
                type="submit"
                className={classes.passwordCard__saveButton}>
                Сохранить пароль
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  )
}
