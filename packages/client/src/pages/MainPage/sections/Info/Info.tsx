import { useNavigate, Link } from 'react-router-dom'
import { Button } from 'antd'
import classes from './Info.module.scss'
import LogoIcon from '@/assets/icons/logo.svg'

export const Info = () => {
  const navigate = useNavigate()
  return (
    <section className={classes.info}>
      <div className={classes.text}>
        <span className={classes.text__subTitle}>Игровая платформа</span>
        <h1 className={classes.text__title}>Твоя следующая игровая сессия</h1>
        <span className={classes.text__description}>
          Играй в браузере, следи за результатами и общайся с другими игроками.
        </span>
        <Link className={classes.text__link} to="/game">
          Играть
        </Link>
      </div>
      <div className={classes.circles}>
        <div className={`${classes.circles__ring} ${classes.circles__outer}`} />
        <div
          className={`${classes.circles__ring} ${classes.circles__middle}`}
        />
        <div className={`${classes.circles__ring} ${classes.circles__inner}`} />
        <img className={classes.circles__logo} src={LogoIcon} />
      </div>
    </section>
  )
}
