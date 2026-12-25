import { Link, useLocation } from 'react-router-dom'
import ChartIcon from '@/assets/icons/chart.svg'
import RefreshIcon from '@/assets/icons/refresh.svg'
import classes from './GameEndPage.module.scss'

interface GameEndLocationState {
  score?: number
  isNewRecord?: boolean
}

const DEFAULT_SCORE = 2480

export const GameEndPage = () => {
  const location = useLocation()
  const state = (location.state as GameEndLocationState | null) ?? null
  const score = state?.score ?? DEFAULT_SCORE
  const isNewRecord = state?.isNewRecord ?? true

  return (
    <main className={classes.gameEndPage}>
      <section className={classes.card}>
        <div className={classes.card__iconBox}>
          <img className={classes.card__icon} src={ChartIcon} alt="" />
        </div>

        <span className={classes.card__badge}>ИГРОВАЯ СЕССИЯ</span>
        <h1 className={classes.card__title}>Игра завершена</h1>
        <p className={classes.card__subtitle}>
          Результат сохранён в вашем профиле.
        </p>

        <div className={classes.scoreBox}>
          <span className={classes.scoreBox__label}>НАБРАНО ЗА СЕССИЮ</span>
          <span className={classes.scoreBox__value}>
            {score.toLocaleString('ru-RU')}
          </span>
        </div>

        {isNewRecord && (
          <div className={classes.recordBadge} role="status">
            <img
              className={classes.recordBadge__icon}
              src={RefreshIcon}
              alt=""
            />
            <span className={classes.recordBadge__text}>
              Лучший результат обновлён
            </span>
          </div>
        )}

        <div className={classes.actions}>
          <Link className={classes.actions__restartLink} to="/game/start">
            Играть снова
          </Link>
          <Link className={classes.actions__menuLink} to="/">
            В меню
          </Link>
        </div>
      </section>
    </main>
  )
}
