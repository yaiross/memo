import { FileFieldProps } from "components/fields/FileField/FileField";
import { InputChangeEvent } from "generics/types/event-types";

function useFileField({ onChange }: FileFieldProps) {
  const handleFileChange = (e: InputChangeEvent): void => {
    const files: FileList | null = e.target.files;

    if (files) {
      onChange(files);
    }
  };

  return {
    handleFileChange
  };
}

export default useFileField

