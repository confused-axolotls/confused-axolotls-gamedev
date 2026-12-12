import classes from './styles.module.scss'
import { Button } from 'antd'

export const MainPage = () => {
  return (
    <div className={classes.mainPage}>
      <h1 className={classes.mainPage__title}>Проверка css-токенов (цвет)</h1>
      <Button type="primary">Проверка подключения Ant Design (кнопка)</Button>
    </div>
  )
}
