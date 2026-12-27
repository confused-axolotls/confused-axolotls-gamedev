import { Link } from 'react-router-dom'
import { Button } from 'antd'
import ClockIcon from '@/assets/icons/clock.svg'
import { useGameStart } from '@/hooks/useGameStart'
import classes from './GameStartPage.module.scss'

const STEPS = [
  {
    number: '01',
    title: 'Проверьте подключение',
    description: 'Оставайтесь на вкладке до конца сессии.',
  },
  {
    number: '02',
    title: 'Запустите отсчёт',
    description: 'После нажатия «Старт» начнётся отсчёт: 3, 2, 1.',
  },
]

export const GameStartPage = () => {
  const { formattedTime, isCounting, isStarted, handleStart } = useGameStart()

  return (
    <main className={classes.gameStartPage}>
      <section className={classes.card}>
        <span className={classes.card__badge}>ИГРОВАЯ СЕССИЯ</span>
        <h1 className={classes.card__title}>Готовы начать?</h1>
        <p className={classes.card__subtitle}>
          Короткая подготовка перед запуском.
        </p>

        <ul className={classes.steps}>
          {STEPS.map(step => (
            <li className={classes.step} key={step.number}>
              <span className={classes.step__number}>{step.number}</span>
              <div className={classes.step__content}>
                <h2 className={classes.step__title}>{step.title}</h2>
                <p className={classes.step__description}>{step.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className={classes.timer}>
          <img className={classes.timer__icon} src={ClockIcon} alt="Таймер" />
          <span className={classes.timer__value}>{formattedTime}</span>
          <span className={classes.timer__label}>
            {isStarted ? 'Игра запущена' : 'До запуска'}
          </span>
        </div>

        <div className={classes.actions}>
          <Button
            type="primary"
            size="large"
            onClick={handleStart}
            disabled={isCounting}>
            Старт
          </Button>
          <Link className={classes.actions__menuLink} to="/">
            В меню
          </Link>
        </div>
      </section>
    </main>
  )
}
