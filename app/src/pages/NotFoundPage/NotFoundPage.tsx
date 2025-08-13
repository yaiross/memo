import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import styles from 'pages/NotFoundPage/NotFoundPage.module.scss';

function NotFoundPage() {
  return (
    <div className={styles.notFoundPage}>
      <FontAwesomeIcon icon={faCartShopping} />
      <h1> אירעה שגיאה בחיפוש... טען <Link to='/'>מחדש</Link></h1>
    </div>
  );
}

export default NotFoundPage;