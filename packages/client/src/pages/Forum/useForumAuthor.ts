import { RootState, useSelector } from '@/store'

export const useForumAuthor = () => {
  const user = useSelector((state: RootState) => state.user.data)

  if (user?.display_name) {
    return user.display_name
  }

  if (user?.login) {
    return user.login
  }

  return 'Игрок'
}
