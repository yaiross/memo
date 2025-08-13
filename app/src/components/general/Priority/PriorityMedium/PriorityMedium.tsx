import { faChevronUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from '../utils/Priority.module.scss';

function PriorityMedium() {
  return (
    <div className={`${styles.priority} ${styles.medium}`}>
      <FontAwesomeIcon icon={faChevronUp} />
      <FontAwesomeIcon icon={faChevronUp} />
    </div>
  );
}

export default PriorityMedium;