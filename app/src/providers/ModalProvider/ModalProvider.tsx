import { createContext } from "react";
import Modal from "components/general/Modal/Modal";
import useModalProvider, { ModalContextValue } from "./useModalProvider";
import { Children } from "generics/types/global-types";

export const ModalContext = createContext<ModalContextValue>({} as ModalContextValue);

interface ModalProviderProps {
  children: Children;
}

function ModalProvider({ children }: ModalProviderProps) {
  const { isOpen, content, ...value } = useModalProvider();

  return (
    <ModalContext.Provider value={value}>
      {isOpen &&
        <Modal>
          {content}
        </Modal>}
      {children}
    </ModalContext.Provider>
  );
}

export default ModalProvider;