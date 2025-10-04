import styles from './newsItem.module.css'

interface PropTypes {
  content: string;
  icon: string
}

/**
 * Блок с новостями
 */
const NewsItem = ({ content, icon }: PropTypes) => {
  return (
    <div className={styles['newsItem']}>
      <div className={styles['newsItemIconCont']}>
        <img src={icon} alt='картинка' />
      </div>
      <div className={styles['newsItemTextCont']}>
        {content}
      </div>
    </div>
  )
}

export default NewsItem
