import { AppFieldDef } from "generics/types/form-types";
import { TextareaChangeEvent, TextareaKeyboardEvent } from "generics/types/event-types";
import styles from './TextField.module.scss';
import { forwardRef } from "react";

export interface TextFieldProps extends Partial<AppFieldDef<any>> {
  autoResize?: boolean;
}

const TextField = forwardRef(({ value, className, autoResize, placeholder, onChange, onKeyDown }: TextFieldProps, ref: any) => {
  if (autoResize) {
    const textarea: HTMLTextAreaElement | null = document.querySelector('textarea');
    textarea?.addEventListener("keyup", (e: KeyboardEvent) => {
      textarea.style.height = 'auto';
      let scrollHeight = (e?.target as any)?.scrollHeight;
      textarea.style.height = `${scrollHeight}px`;
    });
  }

  return (
    <textarea
      className={`${styles.textField} ${className} ${autoResize && styles.autoResize}`}
      ref={ref}
      value={value}
      placeholder={placeholder}
      onChange={(e: TextareaChangeEvent) => onChange && onChange(e.target.value as any)}
      onKeyDown={(e: TextareaKeyboardEvent) => onKeyDown && onKeyDown(e as any)}
    />
  );
});

TextField.defaultProps = {
  autoResize: false
};

export default TextField;