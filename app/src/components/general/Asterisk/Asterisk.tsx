import styles from './Asterisk.module.scss';
import { faAsterisk } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Asterisk() {
  return (
    <FontAwesomeIcon className={styles.asterisk} icon={faAsterisk} />
  );
}

export default Asterisk;