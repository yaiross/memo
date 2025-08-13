import { ReactNode } from "react";
import styles from './FormError.module.scss';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";

interface FormErrorProps {
  icon?: boolean;
  content: ReactNode;
}

function FormError({ icon, content }: FormErrorProps) {
  return (
    <div className={styles.formError}>
      {icon && <FontAwesomeIcon icon={faExclamationTriangle} />}
      <span>{content}</span>
    </div>
  );
}

FormError.defaultProps = {
  icon: true
};

export default FormError;