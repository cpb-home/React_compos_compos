import styles from './serviceItem.module.css'

interface PropTypes {
  title: string;
}

/**
 * Элемент блока со списком сервисов над поисковой строкой
 */
const ServiceItem = ({ title }: PropTypes) => {
  return (
    <div className={styles['serviceItem']}>
      {title}
    </div>
  )
}

export default ServiceItem
