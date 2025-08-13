import { Control, Controller } from 'react-hook-form';
import { AppFieldDef, FieldComponent } from 'generics/types/form-types';
import SelectField from "components/fields/SelectField/SelectField";
import InputField from "components/fields/InputField/InputField";
import NumberField from "components/fields/NumberField/NumberField";
import { FieldTypes } from "generics/enums/field-enums";
import TextField from "components/fields/TextField/TextField";
import FileField from "components/fields/FileField/FileField";
import MultiSelectField from "components/fields/MultiSelectField/MultiSelectField";
import Asterisk from "components/general/Asterisk/Asterisk";
import styles from './FormField.module.scss';
import DateField from "components/fields/DateField/DateField";
import CheckboxField from "components/fields/CheckboxField/CheckboxField";

interface FormFieldProps {
  // React useForm props
  field?: AppFieldDef<any>;
  control?: Control<any, any>;

  // Vanilla props
  min?: number;
  max?: number;
  value?: any;
  options?: any;
  header?: string;
  type?: FieldTypes;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  includeNone?: boolean;
  onChange?: (value: any) => any;
}

const FIELD_TYPES: Record<FieldTypes, FieldComponent> = {
  [FieldTypes.FILE]: FileField,
  [FieldTypes.DATE]: DateField,
  [FieldTypes.INPUT]: InputField,
  [FieldTypes.NUMBER]: NumberField,
  [FieldTypes.SELECT]: SelectField,
  [FieldTypes.TEXT_AREA]: TextField,
  [FieldTypes.RADIO]: CheckboxField,
  [FieldTypes.MULTI_SELECT]: MultiSelectField
};

function FormField({ control, className, field: fieldProps, ...vanillaProps }: FormFieldProps) {
  return (
    <div className={`${styles.formField} ${className}`}>
      <span className={styles.header}>
        {fieldProps?.header || vanillaProps?.header}
        {(fieldProps?.rules?.required || vanillaProps?.required) && <Asterisk />}
      </span>

      {renderFormField(control, fieldProps, vanillaProps)}
    </div>
  );
}

function renderFormField(control: Control<any, any> | undefined, fieldProps: AppFieldDef<any> | undefined, vanillaProps: any | undefined) {
  const fieldType: FieldTypes = fieldProps?.type || vanillaProps?.type;
  const Field: FieldComponent = FIELD_TYPES[fieldType];

  if (control && fieldProps) {
    const { name, rules, value } = fieldProps;
    const { _formState: { errors } } = control;
    const errorMessage = errors[name]?.message === '' ? 'שדה נדרש' : errors[name]?.message;

    return (
      <>
        <Controller
          name={name}
          rules={rules}
          control={control}
          render={({ field: { value: _value, onChange } }) => (
            <Field
              {...fieldProps}
              value={_value ?? value}
              onChange={(value: any) => {
                onChange(value);
                fieldProps.onChange && fieldProps.onChange(value);
              }}
            />
          )}
        />
        {errors[name] && (
          <span className={styles.error}>
            {`${errorMessage}`}
          </span>
        )}
      </>
    );
  } else {
    return (
      <Field
        {...vanillaProps}
        onChange={(value: any) => vanillaProps.onChange && vanillaProps.onChange(value)}
      />
    );
  }
}

export default FormField;