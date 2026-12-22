import { Link } from 'react-router-dom'
import { Alert, Button, Form, Input } from 'antd'
import { useSignUp } from '@/hooks/useSignUp'
import classes from './SignUpPage.module.scss'

const requiredNoSpaces = (message: string) => [
  { required: true, message },
  { whitespace: true, message: 'Поле не может состоять из пробелов' },
]

export const SignUpPage = () => {
  const {
    isLoading,
    error,
    needsProfileRetry,
    handleFinish,
    retryLoadProfile,
  } = useSignUp()

  return (
    <main className={classes.signUp}>
      <section className={classes.card}>
        <p className={classes.card__eyebrow}>Регистрация</p>
        <h1 className={classes.card__title}>Создать аккаунт</h1>
        <p className={classes.card__description}>
          Заполни форму, чтобы присоединиться к игре.
        </p>

        <Form
          layout="vertical"
          requiredMark={false}
          colon={false}
          onFinish={handleFinish}>
          <Form.Item
            label="Имя"
            name="first_name"
            rules={[
              ...requiredNoSpaces('Введите имя'),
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
              ...requiredNoSpaces('Введите фамилию'),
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
              ...requiredNoSpaces('Введите логин'),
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
              ...requiredNoSpaces('Введите email'),
              { type: 'email', message: 'Некорректный email' },
            ]}>
            <Input placeholder="name@example.com" autoComplete="email" />
          </Form.Item>

          <Form.Item
            label="Пароль"
            name="password"
            rules={[
              ...requiredNoSpaces('Введите пароль'),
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
              ...requiredNoSpaces('Введите телефон'),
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

          {needsProfileRetry && (
            <Form.Item>
              <Button
                type="default"
                htmlType="button"
                loading={isLoading}
                onClick={retryLoadProfile}
                block>
                Повторить загрузку профиля
              </Button>
            </Form.Item>
          )}

          <Button
            className={classes.card__submit}
            type="primary"
            htmlType="submit"
            loading={isLoading}
            disabled={needsProfileRetry}
            block>
            Зарегистрироваться
          </Button>

          <Link className={classes.card__signIn} to="/sign-in">
            Уже есть аккаунт? Войти
          </Link>
        </Form>
      </section>
    </main>
  )
}
