import { Link } from 'react-router-dom'
import classes from './Error404.module.scss'
import { ErrorLayout } from '@/layouts/ErrorLayout'

export const Error404 = () => {
  return (
    <ErrorLayout
      subTitle="Ошибка 404"
      title="Страница не найдена"
      description="Возможно, ссылка устарела или страница была перемещена.">
      <div>
        <Link className={classes.link} to="/">
          На главную
        </Link>
      </div>
    </ErrorLayout>
  )
}
