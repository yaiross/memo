import { Children } from "generics/types/global-types";
import styles from './Dropdown.module.scss';

interface DropdownProps {
  children: Children;
  className?: string;
}

function Dropdown({ children, className }: DropdownProps) {
  return (
    <div className={`${styles.dropdown} ${className}`}>
      {children}
    </div>
  );
}

export default Dropdown;