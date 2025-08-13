import { StatusSelectorProps } from "components/general/StatusSelector/StatusSelector";
import { TaskStatuses } from "generics/enums/status-enums";
import { MouseEvent, useState } from 'react';

function useStatusSelector({ edit, onUpdate }: StatusSelectorProps) {
  const [open, setOpen] = useState<boolean>(false);

  const toggle = (): void => {
    setOpen(!open);
  };

  const handleStatusSelectorClick = (): void => {
    edit && toggle();
  };

  const handleStatusClick = (e: MouseEvent, status: TaskStatuses): void => {
    onUpdate && onUpdate(status);
    toggle();
    e.stopPropagation();
  };

  return {
    open,
    handleStatusClick,
    handleStatusSelectorClick
  };
}

export default useStatusSelector;