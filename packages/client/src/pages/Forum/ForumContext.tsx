import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { INITIAL_FORUM_TOPICS } from './forumMock'
import type { ForumTopic, NewCommentPayload, NewTopicPayload } from './types'

type ForumContextValue = {
  topics: ForumTopic[]
  getTopicById: (id: string) => ForumTopic | undefined
  addTopic: (payload: NewTopicPayload, author: string) => ForumTopic
  addComment: (
    topicId: string,
    payload: NewCommentPayload,
    author: string
  ) => ForumCommentResult | null
}

type ForumCommentResult = {
  topicId: string
  commentId: string
}

const ForumContext = createContext<ForumContextValue | null>(null)

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

export const ForumProvider = ({ children }: { children: ReactNode }) => {
  const [topics, setTopics] = useState<ForumTopic[]>(INITIAL_FORUM_TOPICS)

  const getTopicById = useCallback(
    (id: string) => topics.find(topic => topic.id === id),
    [topics]
  )

  const addTopic = useCallback((payload: NewTopicPayload, author: string) => {
    const topic: ForumTopic = {
      id: createId(),
      title: payload.title.trim(),
      content: payload.content.trim(),
      author,
      createdAt: new Date().toISOString(),
      comments: [],
    }

    setTopics(prev => [topic, ...prev])

    return topic
  }, [])

  const addComment = useCallback(
    (topicId: string, payload: NewCommentPayload, author: string) => {
      const commentId = createId()
      let created = false

      setTopics(prev =>
        prev.map(topic => {
          if (topic.id !== topicId) {
            return topic
          }

          created = true

          return {
            ...topic,
            comments: [
              ...topic.comments,
              {
                id: commentId,
                author,
                content: payload.content.trim(),
                createdAt: new Date().toISOString(),
              },
            ],
          }
        })
      )

      if (!created) {
        return null
      }

      return { topicId, commentId }
    },
    []
  )

  const value = useMemo(
    () => ({
      topics,
      getTopicById,
      addTopic,
      addComment,
    }),
    [topics, getTopicById, addTopic, addComment]
  )

  return <ForumContext.Provider value={value}>{children}</ForumContext.Provider>
}

export const useForum = () => {
  const context = useContext(ForumContext)

  if (!context) {
    throw new Error('useForum must be used within ForumProvider')
  }

  return context
}
