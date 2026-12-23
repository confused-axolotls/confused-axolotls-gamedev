import { Button, Form, Input } from 'antd'
import { PasswordData } from '@/api/userAPI'
import { RequestState } from '@/hooks/useProfile'
import { antdValidator } from '@/utils/validation'
import classes from '../../UserProfilePage.module.scss'

interface PasswordFormValues {
  oldPassword: string
  newPassword: string
}

interface UserPasswordCardProps {
  state: RequestState
  onUpdatePassword: (data: PasswordData) => Promise<boolean>
}

export const UserPasswordCard = ({
  state,
  onUpdatePassword,
}: UserPasswordCardProps) => {
  const [form] = Form.useForm<PasswordFormValues>()
  const isLoading = state.status === 'loading'

  const handlePasswordSubmit = async (values: PasswordFormValues) => {
    const isSuccess = await onUpdatePassword({
      oldPassword: values.oldPassword,
      newPassword: values.newPassword,
    })

    if (isSuccess) {
      form.resetFields()
    }
  }

  return (
    <section className={classes.passwordCard}>
      <h2 className={classes.passwordCard__title}>Смена пароля</h2>

      <Form
        form={form}
        layout="vertical"
        onFinish={handlePasswordSubmit}
        requiredMark={false}
        className={classes.passwordCard__form}>
        <Form.Item
          name="oldPassword"
          label={
            <span className={classes.passwordCard__label}>Текущий пароль</span>
          }
          validateTrigger={['onBlur', 'onFocus']}
          rules={[{ validator: antdValidator('oldPassword') }]}>
          <Input.Password
            id="user-current-password"
            placeholder="Введите пароль"
            className={classes.passwordCard__input}
          />
        </Form.Item>

        <Form.Item
          name="newPassword"
          label={
            <span className={classes.passwordCard__label}>Новый пароль</span>
          }
          validateTrigger={['onBlur', 'onFocus']}
          rules={[{ validator: antdValidator('newPassword') }]}>
          <Input.Password
            id="user-new-password"
            placeholder="Минимум 8 символов"
            className={classes.passwordCard__input}
          />
        </Form.Item>

        {state.status === 'error' && (
          <p style={{ color: 'red', marginBottom: 12 }}>{state.message}</p>
        )}

        {state.status === 'success' && (
          <p style={{ color: '#6626be', marginBottom: 12 }}>
            Пароль успешно изменён
          </p>
        )}

        <Button
          type="primary"
          htmlType="submit"
          loading={isLoading}
          className={classes.passwordCard__saveButton}>
          {isLoading ? 'Сохранение...' : 'Сохранить пароль'}
        </Button>
      </Form>
    </section>
  )
}
