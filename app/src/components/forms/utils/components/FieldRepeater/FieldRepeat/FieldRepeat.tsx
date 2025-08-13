import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { Children } from "generics/types/global-types";
import styles from './FieldRepeat.module.scss';

interface FieldRepeatProps {
  id: number;
  className?: string;
  children: Children;
  canDelete: boolean;
  onDelete: (id: number) => void;
}

function FieldRepeat({ id, canDelete, className, children, onDelete }: FieldRepeatProps) {
  return (
    <div className={`${styles.fieldRepeat} ${className}`}>
      <div>{children}</div>

      <FontAwesomeIcon
        className={`${styles.trash} ${!canDelete && styles.disabled}`}
        icon={faTrash}
        onClick={() => onDelete(id)}
      />
    </div>
  );
}

export default FieldRepeat;