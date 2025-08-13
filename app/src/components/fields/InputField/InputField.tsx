import { AppFieldDef } from "generics/types/form-types";
import styles from './InputField.module.scss';
import { InputChangeEvent, InputKeyboardEvent } from "generics/types/event-types";
import { forwardRef } from "react";

export interface InputFieldProps extends Partial<AppFieldDef<any>> { }

const InputField = forwardRef(({ value, disabled, className, placeholder, onChange, onKeyDown }: InputFieldProps, ref: any) => {
  return (
    <div className={`${styles.inputField} ${className}`}>
      <input
        ref={ref}
        type='text'
        value={value}
        disabled={disabled}
        readOnly={disabled}
        placeholder={placeholder ?? 'חפש...'}
        onKeyDown={(e: InputKeyboardEvent) => onKeyDown && onKeyDown(e)}
        onChange={(e: InputChangeEvent) => onChange && onChange(e.target.value as any)}
      />
    </div>
  );
});

export default InputField;