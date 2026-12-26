import { useNavigate } from 'react-router-dom'
import { Button } from 'antd'
import { ErrorLayout } from '@/layouts/ErrorLayout'

export const Error400 = () => {
  const navigate = useNavigate()

  return (
    <ErrorLayout
      subTitle="Ошибка 400"
      title="Некорректный запрос"
      description="Проверьте введённые данные и повторите действие.">
      <div>
        <Button type="primary" size="large" onClick={() => navigate('/')}>
          На главную
        </Button>
      </div>
    </ErrorLayout>
  )
}
