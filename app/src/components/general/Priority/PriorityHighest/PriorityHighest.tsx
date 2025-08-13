import { faChevronUp, faX } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from '../utils/Priority.module.scss';

function PriorityHighest() {
  return (
    <div className={`${styles.priority} ${styles.highest}`}>
      <FontAwesomeIcon icon={faChevronUp} />
      <FontAwesomeIcon icon={faX} />
    </div>
  );
}

export default PriorityHighest;