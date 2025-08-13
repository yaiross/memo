import { MouseEvent } from "react";
import styles from './ActionSelector.module.scss';

interface ActionSelectorProps {
  onClick?: (e: MouseEvent) => void;
}

function ActionSelector({ onClick }: ActionSelectorProps) {
  return (
    <div className={styles.actionSelector} onClick={(e: MouseEvent) => onClick && onClick(e)}>
      <div className={styles.dot}></div>
      <div className={styles.dot}></div>
      <div className={styles.dot}></div>
    </div>
  );
}

export default ActionSelector;