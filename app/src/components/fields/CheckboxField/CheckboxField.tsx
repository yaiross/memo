import { AppFieldDef } from "generics/types/form-types";
import { InputChangeEvent } from "generics/types/event-types";
import styles from './CheckboxField.module.scss';

export interface CheckboxFieldProps extends Partial<AppFieldDef<any>> {
  label?: string;
}

function CheckboxField({ value, label, className, onChange }: CheckboxFieldProps) {
  const handleInputChange = (e: InputChangeEvent): void => {
    const value = e.target.value;
    onChange && onChange(value as any);
  };

  return (
    <div className={`${styles.checkboxField} ${className}`}>
      {label && <div className={styles.label}>{label}</div>}
      <input
        type='checkbox'
        value={value}
        onChange={handleInputChange}
      />
    </div>
  );
}

export default CheckboxField;