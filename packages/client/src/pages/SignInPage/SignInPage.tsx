import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Button, Divider, Form, Input } from 'antd'
import { useDispatch, useSelector } from '@/store'
import {
  clearUserError,
  selectUserError,
  selectUserLoading,
  signInThunk,
} from '@/slices/userSlice'
import { SignInRequest } from '@/api/authApi'
import classes from './SignInPage.module.scss'

export const SignInPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isLoading = useSelector(selectUserLoading)
  const error = useSelector(selectUserError)

  useEffect(() => {
    return () => {
      dispatch(clearUserError())
    }
  }, [dispatch])

  const handleFinish = async (values: SignInRequest) => {
    const result = await dispatch(signInThunk(values))
    if (signInThunk.fulfilled.match(result)) {
      navigate('/', { replace: true })
    }
  }

  return (
    <main className={classes.signIn}>
      <section className={classes.card}>
        <p className={classes.card__eyebrow}>Аккаунт</p>
        <h1 className={classes.card__title}>С возвращением</h1>
        <p className={classes.card__description}>
          Войдите, чтобы продолжить игру.
        </p>

        <Form
          className={classes.card__form}
          layout="vertical"
          requiredMark={false}
          colon={false}
          onFinish={handleFinish}>
          <Form.Item
            label="Логин"
            name="login"
            rules={[{ required: true, message: 'Введите логин' }]}>
            <Input placeholder="Например, nord_7" autoComplete="username" />
          </Form.Item>

          <Form.Item
            label="Пароль"
            name="password"
            rules={[{ required: true, message: 'Введите пароль' }]}>
            <Input
              type="password"
              placeholder="Введите пароль"
              autoComplete="current-password"
            />
          </Form.Item>

          {error && (
            <Form.Item>
              <Alert title={error} type="error" showIcon />
            </Form.Item>
          )}

          <Button
            className={classes.card__submit}
            type="primary"
            htmlType="submit"
            loading={isLoading}
            block>
            Войти
          </Button>

          <Divider className={classes.card__divider} plain>
            или
          </Divider>

          <Button className={classes.card__oauth} htmlType="button" block>
            Войти через Яндекс
          </Button>

          <Button
            className={classes.card__register}
            type="link"
            htmlType="button"
            onClick={() => navigate('/sign-up')}
            block>
            Создать аккаунт
          </Button>
        </Form>
      </section>
    </main>
  )
}
