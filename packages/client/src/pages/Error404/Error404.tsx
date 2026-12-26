import { useNavigate } from 'react-router-dom'
import { Button } from 'antd'
import { ErrorLayout } from '@/layouts/ErrorLayout'

export const Error404 = () => {
  const navigate = useNavigate()

  return (
    <ErrorLayout
      subTitle="Ошибка 404"
      title="Страница не найдена"
      description="Возможно, ссылка устарела или страница была перемещена.">
      <div>
        <Button type="primary" size="large" onClick={() => navigate('/')}>
          На главную
        </Button>
      </div>
    </ErrorLayout>
  )
}
