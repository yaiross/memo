import { faChevronUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from '../utils/Priority.module.scss';

function PriorityLow() {
  return (
    <div className={`${styles.priority} ${styles.low}`}>
      <FontAwesomeIcon icon={faChevronUp} />
    </div>
  );
}

export default PriorityLow;