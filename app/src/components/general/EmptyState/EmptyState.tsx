import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from './EmptyState.module.scss';
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";

interface EmptyStateProps {
  icon: IconDefinition;
  title: string;
  subtext?: string;
}

function EmptyState({ icon, title, subtext }: EmptyStateProps) {
  return (
    <div className={styles.emptyState}>
      <FontAwesomeIcon icon={icon} />
      <span className={styles.title}>{title}</span>
      <span className={styles.subtext}>{subtext}</span>
    </div>
  );
}

export default EmptyState;