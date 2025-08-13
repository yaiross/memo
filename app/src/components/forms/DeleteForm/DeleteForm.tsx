import { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { ModalContext } from "providers/ModalProvider/ModalProvider";
import Button from "components/general/Button/Button";
import styles from 'components/forms/DeleteForm/DeleteForm.module.scss';

interface DeleteFormProps {
  type: string;
  name: string;
  onCancel?: () => void;
  onConfirm: () => Promise<void>;
}

function DeleteForm({ type, name, onConfirm, onCancel }: DeleteFormProps) {
  const { handleCloseModal } = useContext(ModalContext);

  const handleCancelClick = (): void => {
    onCancel && onCancel();
    handleCloseModal();
  };

  return (
    <div className={styles.deleteForm}>
      <header>
        <FontAwesomeIcon icon={faTrash} />
        {type} - {name}
      </header>

      <p>
        אתה עומד למחוק את {name}
        <br />
        האם את/ה בטוח/ה?
      </p>

      <div className={styles.buttons}>
        <Button delete secondary onClick={handleCancelClick}>
          ביטול
        </Button>
        <Button delete onClick={() => onConfirm()}>
          מחק
        </Button>
      </div>
    </div>
  );
}

export default DeleteForm;
