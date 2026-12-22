import { Alert, Button, Divider, Form, Input } from 'antd'
import { useSignIn } from '@/hooks/useSignIn'
import { antdValidator } from '@/utils/validation'
import classes from './SignInPage.module.scss'

export const SignInPage = () => {
  const { isLoading, error, handleFinish, goToSignUp } = useSignIn()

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
          validateTrigger={['onBlur', 'onFocus']}
          onFinish={handleFinish}>
          <Form.Item
            label="Логин"
            name="login"
            rules={[{ validator: antdValidator('login') }]}>
            <Input placeholder="Например, nord_7" autoComplete="username" />
          </Form.Item>

          <Form.Item
            label="Пароль"
            name="password"
            rules={[{ validator: antdValidator('password') }]}>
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
            onClick={goToSignUp}
            block>
            Создать аккаунт
          </Button>
        </Form>
      </section>
    </main>
  )
}
