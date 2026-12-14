import { Outlet } from 'react-router-dom'
import classes from './DefaultLayout.module.scss'

export const DefaultLayout = () => (
  <div className={classes.defaultLayout}>
    <header className={classes.defaultLayout__header}>
      <div className={classes.defaultLayout__container}>
        Тут будет лого и навигация
      </div>
    </header>

    <div className={classes.defaultLayout__content}>
      <div className={classes.defaultLayout__container}>
        <Outlet />
      </div>
    </div>

    <footer className={classes.defaultLayout__footer}>
      <div className={classes.defaultLayout__container}>Это контент футера</div>
    </footer>
  </div>
)
