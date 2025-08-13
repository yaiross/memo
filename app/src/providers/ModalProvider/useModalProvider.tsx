import { useState, useEffect, ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

export interface ModalContextValue {
  handleOpenModal: (content: ReactNode) => void;
  handleCloseModal: () => void;
}

function useModalProvider() {
  const location = useLocation();

  const [content, setContent] = useState<ReactNode>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    handleCloseModal();
  }, [location]);

  const handleOpenModal = (content: ReactNode): void => {
    setIsOpen(true);
    setContent(content);
    window.blur();
  };

  const handleCloseModal = (): void => {
    setIsOpen(false);
    setContent(null);
  };

  return {
    isOpen,
    content,
    handleOpenModal,
    handleCloseModal
  };
}

export default useModalProvider;