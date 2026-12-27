import type { ForumTopic } from './types'

export const INITIAL_FORUM_TOPICS: ForumTopic[] = [
  {
    id: '1',
    title: 'тестовая тема',
    content: 'это тестовая тема',
    author: 'test',
    createdAt: new Date().toISOString(),
    comments: [],
  },
]
