export type ForumComment = {
  id: string
  author: string
  content: string
  createdAt: string
}

export type ForumTopic = {
  id: string
  title: string
  content: string
  author: string
  createdAt: string
  comments: ForumComment[]
}

export type NewTopicPayload = {
  title: string
  content: string
}

export type NewCommentPayload = {
  content: string
}
