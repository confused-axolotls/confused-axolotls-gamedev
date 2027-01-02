import { Link } from 'react-router-dom'
import classes from './Error500.module.scss'
import { ErrorLayout } from '@/layouts/ErrorLayout'

export const Error500 = () => {
  return (
    <ErrorLayout
      subTitle="Ошибка 500"
      title="Ошибка сервера"
      description="Не удалось загрузить страницу. Попробуйте еще раз через минуту.">
      <div>
        <Link className={classes.link} to="/">
          На главную
        </Link>
      </div>
    </ErrorLayout>
  )
}
