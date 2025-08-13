import useNumberField from "components/fields/NumberField/useNumberField";
import styles from './NumberField.module.scss';
import { AppFieldDef } from "generics/types/form-types";
import { FieldOutputTypes } from "generics/enums/field-enums";

export interface NumberFieldProps extends Partial<AppFieldDef<any>> { }

function NumberField(props: NumberFieldProps) {
  const {
    inputRef,
    handleValueChange
  } = useNumberField(props);

  const { value, disabled, className, placeholder } = props;

  return (
    <div className={`${styles.numberField} ${className}`}>
      <input
        type='text'
        value={value}
        ref={inputRef}
        disabled={disabled}
        placeholder={placeholder}
        onChange={handleValueChange}
      />
    </div>
  );
}

NumberField.defaultProps = {
  outputType: FieldOutputTypes.NUMBER
};

export default NumberField;