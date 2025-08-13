import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { MouseEvent } from 'react';
import { TASK_STATUSES } from 'generics/maps/status-maps';
import { TaskStatuses } from "generics/enums/status-enums";
import styles from './StatusSelector.module.scss';
import useStatusSelector from "components/general/StatusSelector/useStatusSelector";

export interface StatusSelectorProps {
  edit?: boolean;
  value: TaskStatuses;
  className?: string;
  onUpdate?: (status: TaskStatuses) => void;
}

function StatusSelector(props: StatusSelectorProps) {
  const {
    open,
    handleStatusClick,
    handleStatusSelectorClick
  } = useStatusSelector(props);

  const { edit, value, className } = props;
  const statuses = Object.keys(TASK_STATUSES) as TaskStatuses[];

  return (
    <span
      className={`${styles.statusSelector} ${styles[value]} ${className} ${edit && styles.edit}`}
      onClick={handleStatusSelectorClick}
    >
      <span>{TASK_STATUSES[value]}</span>
      {edit && <FontAwesomeIcon icon={open ? faChevronUp : faChevronDown} />}

      {open && (
        <div className={styles.dropDown}>
          {statuses.map((status: TaskStatuses) => {
            return status !== value && (
              <span
                key={status}
                className={styles[status]}
                onClick={(e: MouseEvent) => handleStatusClick(e, status)}>
                {TASK_STATUSES[status]}
              </span>
            );
          })}
        </div>
      )}
    </span>
  );
}

StatusSelector.defaultProps = {
  edit: true
};

export default StatusSelector;