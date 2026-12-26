import { ReactNode } from 'react'
import classes from './ErrorLayout.module.scss'
import AlertSvg from '@/assets/icons/alert.svg'

interface ErrorLayoutProps {
  subTitle: string
  title: string
  description: string
  children: ReactNode
}

export const ErrorLayout = ({ children, ...props }: ErrorLayoutProps) => {
  return (
    <main className={classes.errorLayout}>
      <div className={classes.content}>
        <img
          className={classes.content__errorIcon}
          src={AlertSvg}
          alt="Иконка ошибки"
        />
        <span className={classes.content__subTitle}>{props.subTitle}</span>
        <h1 className={classes.content__title}>{props.title}</h1>
        <p className={classes.content__description}>{props.description}</p>
        {children}
      </div>
    </main>
  )
}
