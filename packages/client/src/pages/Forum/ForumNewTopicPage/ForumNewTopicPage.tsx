import { Link, useNavigate } from 'react-router-dom'
import { Button, Form, Input } from 'antd'
import { useForum } from '../ForumContext'
import { useForumAuthor } from '../useForumAuthor'
import shared from '../Forum.shared.module.scss'

type TopicFormValues = {
  title: string
  content: string
}

export const ForumNewTopicPage = () => {
  const navigate = useNavigate()
  const { addTopic } = useForum()
  const author = useForumAuthor()
  const [form] = Form.useForm<TopicFormValues>()

  const handleFinish = (values: TopicFormValues) => {
    const topic = addTopic(values, author)
    navigate(`/forum/${topic.id}`)
  }

  return (
    <main className={shared.page}>
      <Link className={shared.backLink} to="/forum">
        ← К списку тем
      </Link>

      <header className={shared.header}>
        <p className={shared.header__eyebrow}>Сообщество</p>
        <h1 className={shared.header__title}>Новая тема</h1>
        <p className={shared.header__subtitle}>
          Краткий заголовок и понятное описание помогут быстрее получить ответы.
        </p>
      </header>

      <section className={`${shared.panel} ${shared.formCard}`}>
        <Form
          form={form}
          layout="vertical"
          requiredMark={false}
          colon={false}
          validateTrigger={['onBlur', 'onSubmit']}
          onFinish={handleFinish}>
          <Form.Item
            label="Заголовок"
            name="title"
            rules={[
              { required: true, message: 'Введите заголовок' },
              { min: 3, message: 'Минимум 3 символа' },
              { max: 120, message: 'Не больше 120 символов' },
            ]}>
            <Input placeholder="Например, как пройти сложный уровень" />
          </Form.Item>

          <Form.Item
            label="Текст темы"
            name="content"
            rules={[
              { required: true, message: 'Опишите тему' },
              { min: 10, message: 'Минимум 10 символов' },
            ]}>
            <Input.TextArea
              placeholder="Расскажите подробнее, что хотите обсудить"
              rows={6}
              showCount
              maxLength={2000}
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Опубликовать
            </Button>
            <Link to="/forum" style={{ marginLeft: 12 }}>
              Отмена
            </Link>
          </Form.Item>
        </Form>
      </section>
    </main>
  )
}
