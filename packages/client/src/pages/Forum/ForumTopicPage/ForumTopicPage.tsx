import { Link, useParams } from 'react-router-dom'
import { Button, Form, Input } from 'antd'
import { useForum } from '../ForumContext'
import { formatForumDate } from '../formatForumDate'
import { useForumAuthor } from '../useForumAuthor'
import shared from '../Forum.shared.module.scss'

type CommentFormValues = {
  content: string
}

export const ForumTopicPage = () => {
  const { topicId = '' } = useParams()
  const { getTopicById, addComment } = useForum()
  const author = useForumAuthor()
  const topic = getTopicById(topicId)
  const [form] = Form.useForm<CommentFormValues>()

  if (!topic) {
    return (
      <main className={shared.page}>
        <Link className={shared.backLink} to="/forum">
          ← К списку тем
        </Link>
        <p className={shared.notFound}>Тема не найдена или была удалена.</p>
        <Link to="/forum/new">
          <Button type="primary">Создать новую тему</Button>
        </Link>
      </main>
    )
  }

  const handleCommentSubmit = (values: CommentFormValues) => {
    addComment(topic.id, values, author)
    form.resetFields()
  }

  return (
    <main className={shared.page}>
      <Link className={shared.backLink} to="/forum">
        ← К списку тем
      </Link>

      <article className={shared.panel}>
        <h1 className={shared.topicDetail__title}>{topic.title}</h1>
        <div className={shared.topicDetail__meta}>
          <span>Автор: {topic.author}</span>
          <span>{formatForumDate(topic.createdAt)}</span>
        </div>
        <p className={shared.topicDetail__content}>{topic.content}</p>
      </article>

      <section className={shared.comments}>
        <h2 className={shared.comments__title}>
          Комментарии ({topic.comments.length})
        </h2>

        {topic.comments.length === 0 ? (
          <p className={shared.empty}>
            Пока нет комментариев. Напишите первый.
          </p>
        ) : (
          <ul className={shared.comments__list}>
            {topic.comments.map(comment => (
              <li className={shared.comment} key={comment.id}>
                <div className={shared.comment__meta}>
                  <span className={shared.comment__author}>
                    {comment.author}
                  </span>
                  <span>{formatForumDate(comment.createdAt)}</span>
                </div>
                <p className={shared.comment__text}>{comment.content}</p>
              </li>
            ))}
          </ul>
        )}

        <div className={`${shared.panel} ${shared.formCard}`}>
          <Form
            form={form}
            layout="vertical"
            requiredMark={false}
            colon={false}
            validateTrigger={['onBlur', 'onSubmit']}
            onFinish={handleCommentSubmit}>
            <Form.Item
              label="Ваш комментарий"
              name="content"
              rules={[
                { required: true, message: 'Введите текст комментария' },
                { min: 2, message: 'Минимум 2 символа' },
              ]}>
              <Input.TextArea
                placeholder="Поделитесь мнением или советом"
                rows={4}
                showCount
                maxLength={1000}
              />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Отправить
              </Button>
            </Form.Item>
          </Form>
        </div>
      </section>
    </main>
  )
}
