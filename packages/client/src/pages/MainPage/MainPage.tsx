import classes from './MainPage.module.scss'
import { Info } from './sections/Info'
import { OtherPages } from './sections/OtherPages'

export const MainPage = () => {
  return (
    <main className={classes.mainPage}>
      <Info />
      <OtherPages />
    </main>
  )
}
