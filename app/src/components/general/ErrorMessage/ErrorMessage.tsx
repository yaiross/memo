import { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExclamationCircle } from "@fortawesome/free-solid-svg-icons";
import { ModalContext } from "providers/ModalProvider/ModalProvider";
import Button from "components/general/Button/Button";
import styles from 'components/general/ErrorMessage/ErrorMessage.module.scss';

interface ErrorMessageProps {
  text: string;
}

function ErrorMessage({ text }: ErrorMessageProps) {
  const { handleCloseModal } = useContext(ModalContext);

  return (
    <div className={styles.errorMessage}>
      <header>
        <FontAwesomeIcon icon={faExclamationCircle} />
        שגיאה
      </header>

      <p>
        {text}
      </p>

      <div className={styles.buttons}>
        <Button delete onClick={() => handleCloseModal()}>
          אוקיי
        </Button>
      </div>
    </div>
  );
}

export default ErrorMessage;
