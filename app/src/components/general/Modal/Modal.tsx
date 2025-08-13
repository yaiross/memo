import { MouseEvent, useContext, useState } from 'react';
import { ModalContext } from 'providers/ModalProvider/ModalProvider';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faX } from '@fortawesome/free-solid-svg-icons';
import { Children } from 'generics/types/global-types';
import styles from 'components/general/Modal/Modal.module.scss';

interface ModalProps {
  children: Children;
}

interface PageCoordinates {
  pageX: number;
  pageY: number;
}

function Modal({ children }: ModalProps) {
  const { handleCloseModal } = useContext(ModalContext);

  const [modalMouseDownCoordinates, setModalMouseDownCoordinates] = useState<PageCoordinates | undefined>(undefined);

  const onMaskClick = (e: any) => {
    if (e.pageX === modalMouseDownCoordinates?.pageX && e.pageY === modalMouseDownCoordinates?.pageY) {
      handleCloseModal();
    }
  };

  const onModalDown = (e: MouseEvent) => {
    const coordinates: PageCoordinates = {
      pageX: e.pageX,
      pageY: e.pageY
    };
    setModalMouseDownCoordinates(coordinates);
  };

  const onModalClick = (e: MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div className={styles.mask} onMouseDown={onModalDown} onClick={onMaskClick}>
      <div className={styles.modal} onMouseDown={onModalDown} onClick={onModalClick}>
        <FontAwesomeIcon icon={faX} className={styles.close} onClick={handleCloseModal} />
        {children}
      </div>
    </div>
  );
}

export default Modal;