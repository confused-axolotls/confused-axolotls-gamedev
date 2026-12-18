import { useState } from 'react'
import { Avatar, Button, Descriptions, Divider, Switch, Upload } from 'antd'
import type { UploadProps } from 'antd'
import classes from '../../UserProfilePage.module.scss'
import ProfileImg from '@/assets/icons/profile.svg'

interface UserInfoCardProps {
  onUpdateAvatar: (file: File) => Promise<string | null>
  isLoading: boolean
}

export const UserInfoCard = ({
  onUpdateAvatar,
  isLoading,
}: UserInfoCardProps) => {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)

  const handleBeforeUpload: UploadProps['beforeUpload'] = async file => {
    const newAvatarUrl = await onUpdateAvatar(file)
    if (newAvatarUrl) {
      setAvatarUrl(newAvatarUrl)
    }
    return false
  }

  const avatarSrc = avatarUrl || ProfileImg

  return (
    <section className={classes.userCard}>
      <div className={classes.userCard__info}>
        <Avatar
          src={avatarSrc}
          alt="Аватар: Иван Иванов"
          shape="square"
          size={64}
          className={classes.userCard__avatar}
        />
        <div className={classes.userCard__details}>
          <h2 className={classes.userCard__name}>Иван Иванов</h2>
          <p className={classes.userCard__id}>@someID</p>
        </div>
      </div>

      <Upload
        accept="image/jpeg,image/png,image/gif,image/webp"
        showUploadList={false}
        beforeUpload={handleBeforeUpload}
        disabled={isLoading}>
        <Button loading={isLoading} className={classes.userCard__avatarButton}>
          {isLoading ? 'Загрузка...' : 'Изменить аватар'}
        </Button>
      </Upload>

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
          <a href="mailto:ivan@example.com" className={classes.contacts__link}>
            ivan@example.com
          </a>
        </Descriptions.Item>

        <Descriptions.Item
          label={<span className={classes.contacts__title}>Телефон</span>}
          className={classes.contacts__item}>
          <a href="tel:+79990000000" className={classes.contacts__link}>
            +7 999 000-00-00
          </a>
        </Descriptions.Item>
      </Descriptions>

      <div className={classes.darkMode}>
        <label
          htmlFor="user-dark-mode-switch"
          className={classes.darkMode__label}>
          Тёмная тема
        </label>
        <Switch
          id="user-dark-mode-switch"
          className={classes.darkMode__toggle}
        />
      </div>
    </section>
  )
}
