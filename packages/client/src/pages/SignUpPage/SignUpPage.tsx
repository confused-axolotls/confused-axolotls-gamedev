import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Alert, Button, Form, Input } from 'antd'
import { useDispatch, useSelector } from '@/store'
import {
  clearUserError,
  selectUserError,
  selectUserLoading,
  signUpThunk,
} from '@/slices/userSlice'
import { authApi, SignUpRequest } from '@/api/authApi'
import classes from './SignUpPage.module.scss'

export const SignUpPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const isLoading = useSelector(selectUserLoading)
  const error = useSelector(selectUserError)

  useEffect(() => {
    void authApi.resetSession()

    return () => {
      dispatch(clearUserError())
    }
  }, [dispatch])

  const handleFinish = async (values: SignUpRequest) => {
    await authApi.resetSession()
    const result = await dispatch(signUpThunk(values))
    if (signUpThunk.fulfilled.match(result)) {
      navigate('/', { replace: true })
    }
  }

  return (
    <main className={classes.signUp}>
      <section className={classes.card}>
        <p className={classes.card__eyebrow}>Регистрация</p>
        <h1 className={classes.card__title}>Создать аккаунт</h1>
        <p className={classes.card__description}>
          Заполни форму, чтобы присоединиться к игре.
        </p>

        <Form
          className={classes.card__form}
          layout="vertical"
          requiredMark={false}
          colon={false}
          onFinish={handleFinish}>
          <Form.Item
            label="Имя"
            name="first_name"
            rules={[
              { required: true, message: 'Введите имя' },
              {
                pattern: /^[A-ZА-ЯЁ][a-zа-яёA-ZА-ЯЁ-]*$/,
                message: 'С заглавной буквы, без пробелов и цифр',
              },
            ]}>
            <Input placeholder="Иван" autoComplete="given-name" />
          </Form.Item>

          <Form.Item
            label="Фамилия"
            name="second_name"
            rules={[
              { required: true, message: 'Введите фамилию' },
              {
                pattern: /^[A-ZА-ЯЁ][a-zа-яёA-ZА-ЯЁ-]*$/,
                message: 'С заглавной буквы, без пробелов и цифр',
              },
            ]}>
            <Input placeholder="Иванов" autoComplete="family-name" />
          </Form.Item>

          <Form.Item
            label="Логин"
            name="login"
            rules={[
              { required: true, message: 'Введите логин' },
              {
                pattern: /^(?=.*[a-zA-Z])[a-zA-Z0-9_-]{3,20}$/,
                message: 'От 3 до 20 символов, латиница',
              },
            ]}>
            <Input placeholder="nord_7" autoComplete="username" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Введите email' },
              { type: 'email', message: 'Некорректный email' },
            ]}>
            <Input placeholder="name@example.com" autoComplete="email" />
          </Form.Item>

          <Form.Item
            label="Пароль"
            name="password"
            rules={[
              { required: true, message: 'Введите пароль' },
              {
                pattern: /^(?=.*[A-Z])(?=.*\d).{8,40}$/,
                message: 'От 8 символов, заглавная буква и цифра',
              },
            ]}>
            <Input.Password
              placeholder="Например, Secret123"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            label="Телефон"
            name="phone"
            rules={[
              { required: true, message: 'Введите телефон' },
              {
                pattern: /^\+?\d{10,15}$/,
                message: 'От 10 до 15 цифр, можно с +',
              },
            ]}>
            <Input placeholder="+79991234567" autoComplete="tel" />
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
            Зарегистрироваться
          </Button>

          <Button
            className={classes.card__signIn}
            type="link"
            htmlType="button"
            onClick={() => navigate('/sign-in')}
            block>
            Уже есть аккаунт? Войти
          </Button>
        </Form>
      </section>
    </main>
  )
}
