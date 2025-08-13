import { FileTypes } from "generics/enums/field-enums";
import styles from './FileField.module.scss';
import { AppFieldDef } from "generics/types/form-types";
import useFileField from "components/fields/FileField/useFileField";

export interface FileFieldProps extends Partial<AppFieldDef<any>> {
  multiple?: boolean;
  className?: string;
  fileType?: FileTypes;
  onChange: (files: any) => void;
}

function FileField({ name, fileType, className, multiple, onChange }: FileFieldProps) {
  const {
    handleFileChange
  } = useFileField({ fileType, className, onChange });

  return (
    <div className={`${styles.fileField} ${className}`}>
      <input
        type="file"
        name={name}
        accept={fileType}
        multiple={multiple}
        onChange={handleFileChange}
      />
    </div>
  );
}

FileField.defaultProps = {
  fileType: '*/*',
};

export default FileField;