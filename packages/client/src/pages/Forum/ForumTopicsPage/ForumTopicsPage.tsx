import { Link } from 'react-router-dom'
import { Button } from 'antd'
import { useForum } from '../ForumContext'
import { formatForumDate } from '../formatForumDate'
import shared from '../Forum.shared.module.scss'

export const ForumTopicsPage = () => {
  const { topics } = useForum()

  return (
    <main className={shared.page}>
      <header className={shared.header}>
        <p className={shared.header__eyebrow}>Сообщество</p>
        <h1 className={shared.header__title}>Форум</h1>
        <p className={shared.header__subtitle}>
          Обсуждайте игру, делитесь советами и задавайте вопросы команде.
        </p>
        <div className={shared.header__actions}>
          <Link to="/forum/new">
            <Button type="primary">Создать тему</Button>
          </Link>
        </div>
      </header>

      {topics.length === 0 ? (
        <p className={shared.empty}>
          Пока нет тем. Станьте первым, кто начнёт обсуждение.
        </p>
      ) : (
        <ul className={shared.topicList}>
          {topics.map(topic => (
            <li className={shared.topicCard} key={topic.id}>
              <Link
                className={shared.topicCard__link}
                to={`/forum/${topic.id}`}>
                <h2 className={shared.topicCard__title}>{topic.title}</h2>
                <p className={shared.topicCard__excerpt}>{topic.content}</p>
                <div className={shared.topicCard__meta}>
                  <span>Автор: {topic.author}</span>
                  <span>{formatForumDate(topic.createdAt)}</span>
                  <span>Комментариев: {topic.comments.length}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
