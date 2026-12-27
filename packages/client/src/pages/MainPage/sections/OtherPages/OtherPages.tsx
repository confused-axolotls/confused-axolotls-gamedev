import { Link } from 'react-router-dom'
import classes from './OtherPages.module.scss'
import MessageIcon from '@/assets/icons/message.svg'
import ChartIcon from '@/assets/icons/chart.svg'
import ProfileIcon from '@/assets/icons/profile.svg'
import ArrowIcon from '@/assets/icons/arrow.svg'

const pagesInfo = [
  {
    title: 'Форум',
    description: 'Обсуждай игру с сообществом',
    icon: MessageIcon,
    to: '/forum',
  },
  {
    title: 'Лидерборд',
    description: 'Сравни результаты игроков',
    icon: ChartIcon,
  },
  {
    title: 'Профиль',
    description: 'Управляй своим аккаунтом',
    icon: ProfileIcon,
    to: '/profile',
  },
] as const

export const OtherPages = () => {
  return (
    <section className={classes.otherPages}>
      <h2 className={classes.otherPages__title}>За пределами игры</h2>
      <ul className={classes.pagesCards}>
        {pagesInfo.map(pageInfo => {
          const card = (
            <>
              <img
                className={classes.card__icon}
                src={pageInfo.icon}
                alt={pageInfo.title}
              />
              <h3 className={classes.card__title}>{pageInfo.title}</h3>
              <span className={classes.card__description}>
                {pageInfo.description}
              </span>
              <img
                src={ArrowIcon}
                className={classes.card__arrow}
                alt="Стрелка"
              />
            </>
          )

          return (
            <li
              className={`${classes.pagesCards__card} ${classes.card}`}
              key={pageInfo.title}>
              {'to' in pageInfo && pageInfo.to ? (
                <Link className={classes.card__link} to={pageInfo.to}>
                  {card}
                </Link>
              ) : (
                card
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
