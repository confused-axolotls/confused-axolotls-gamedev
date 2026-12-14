import classes from './styles.module.scss'
import { Info, OtherPages } from './sections'

export const MainPage = () => {
  return (
    <main className={classes.mainPage}>
      <Info />
      <OtherPages />
    </main>
  )
}
