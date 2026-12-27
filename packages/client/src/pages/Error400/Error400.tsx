import { Link } from 'react-router-dom'
import classes from './Error400.module.scss'
import { ErrorLayout } from '@/layouts/ErrorLayout'

export const Error400 = () => {
  return (
    <ErrorLayout
      subTitle="Ошибка 400"
      title="Некорректный запрос"
      description="Проверьте введённые данные и повторите действие.">
      <div>
        <Link className={classes.link} to="/">
          На главную
        </Link>
      </div>
    </ErrorLayout>
  )
}
