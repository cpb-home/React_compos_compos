import styles from './adv.module.css';

/**
 * Блок справа с рекламным банером
 * По идее, данные приходят извне, а он только отображает.
 */
const Adv = () => {
  return (
    <div className={styles['advItem']}>
      <img src='https://papik.pro/uploads/posts/2023-01/1674191462_papik-pro-p-risunok-afrika-41.jpg' alt='картинка' />
      <h5>Работа над ошибками</h5>
      <p>Смотрите на Яндексе и запоминайте</p>
    </div>
  )
}

export default Adv
