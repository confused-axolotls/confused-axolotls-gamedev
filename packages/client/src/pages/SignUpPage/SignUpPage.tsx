import { Link } from 'react-router-dom'
import { Alert, Button, Form, Input } from 'antd'
import { useSignUp } from '@/hooks/useSignUp'
import { antdValidator } from '@/utils/validation'
import classes from './SignUpPage.module.scss'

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
          validateTrigger={['onBlur', 'onFocus']}
          onFinish={handleFinish}>
          <Form.Item
            label="Имя"
            name="first_name"
            rules={[{ validator: antdValidator('first_name') }]}>
            <Input placeholder="Иван" autoComplete="given-name" />
          </Form.Item>

          <Form.Item
            label="Фамилия"
            name="second_name"
            rules={[{ validator: antdValidator('second_name') }]}>
            <Input placeholder="Иванов" autoComplete="family-name" />
          </Form.Item>

          <Form.Item
            label="Логин"
            name="login"
            rules={[{ validator: antdValidator('login') }]}>
            <Input placeholder="nord_7" autoComplete="username" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ validator: antdValidator('email') }]}>
            <Input placeholder="name@example.com" autoComplete="email" />
          </Form.Item>

          <Form.Item
            label="Пароль"
            name="password"
            rules={[{ validator: antdValidator('password') }]}>
            <Input.Password
              placeholder="Например, Secret123"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            label="Телефон"
            name="phone"
            rules={[{ validator: antdValidator('phone') }]}>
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
