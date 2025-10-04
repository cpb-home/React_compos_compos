import styles from './tab.module.css'

interface PropTypes {
  title: string
}

/**
 * Блок вкладок над новостями
 */
const Tab = ({ title }: PropTypes) => {
  return (
    <div className={styles['tab']}>
      {title}
    </div>
  )
}

export default Tab
