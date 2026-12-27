import {
  Avatar,
  Button,
  Descriptions,
  Divider,
  Switch,
  Upload,
  Tooltip,
} from 'antd'
import type { UploadProps } from 'antd'
import {
  ALLOWED_AVATAR_TYPES,
  RequestState,
  UserProfile,
} from '@/hooks/useProfile'
import classes from '../../UserProfilePage.module.scss'
import ProfileImg from '@/assets/icons/profile.svg'

interface UserInfoCardProps {
  profile: UserProfile
  state: RequestState
  isLoggingOut: boolean
  onUpdateAvatar: (file: File) => Promise<void>
  onLogout: () => void
}

export const UserInfoCard = ({
  profile,
  state,
  isLoggingOut,
  onUpdateAvatar,
  onLogout,
}: UserInfoCardProps) => {
  const isLoading = state.status === 'loading'

  const handleBeforeUpload: UploadProps['beforeUpload'] = async file => {
    await onUpdateAvatar(file)

    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      return Upload.LIST_IGNORE
    }

    return false
  }

  return (
    <section className={classes.userCard}>
      <div className={classes.userCard__info}>
        <Avatar
          src={profile.avatar || ProfileImg}
          alt={`Аватар: ${profile.name}`}
          shape="square"
          size={64}
          className={classes.userCard__avatar}
        />
        <div className={classes.userCard__details}>
          <h2 className={classes.userCard__name}>{profile.name}</h2>
          <p className={classes.userCard__id}>{profile.username}</p>
        </div>
      </div>

      <Upload
        accept={ALLOWED_AVATAR_TYPES.join(',')}
        showUploadList={false}
        beforeUpload={handleBeforeUpload}
        disabled={isLoading}>
        <Button loading={isLoading} className={classes.userCard__avatarButton}>
          {isLoading ? 'Загрузка...' : 'Изменить аватар'}
        </Button>
      </Upload>

      {state.status === 'error' && (
        <p style={{ color: 'red', marginTop: 8 }}>{state.message}</p>
      )}

      <Divider className={classes.userCard__divider} />

      <Descriptions
        column={1}
        className={classes.contacts}
        classNames={{
          label: classes.contacts__label,
          content: classes.contacts__value,
        }}>
        <Descriptions.Item
          label={<span className={classes.contacts__title}>Email</span>}
          className={classes.contacts__item}>
          <a
            href={`mailto:${profile.email}`}
            className={classes.contacts__link}>
            {profile.email}
          </a>
        </Descriptions.Item>

        <Descriptions.Item
          label={<span className={classes.contacts__title}>Телефон</span>}
          className={classes.contacts__item}>
          <a href={`tel:${profile.phone}`} className={classes.contacts__link}>
            {profile.phone}
          </a>
        </Descriptions.Item>
      </Descriptions>

      <div className={classes.darkMode}>
        <label
          htmlFor="user-dark-mode-switch"
          className={classes.darkMode__label}>
          Тёмная тема
        </label>
        <Tooltip title="Скоро будет доступно">
          <Switch
            id="user-dark-mode-switch"
            className={classes.darkMode__toggle}
            disabled
          />
        </Tooltip>
      </div>

      <Button danger type="primary" loading={isLoggingOut} onClick={onLogout}>
        Выйти
      </Button>
    </section>
  )
}
