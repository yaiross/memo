import Select from "react-select";
import styles from 'components/fields/SelectField/SelectField.module.scss';
import { TableColumn } from "components/general/Table/utils/interfaces";
import { useMemo } from "react";

export interface SelectFieldOption {
  value: number | string | undefined;
  label: string;
}

interface SelectFieldProps {
  value: any;
  options?: any;
  disabled?: boolean;
  includeNone?: boolean;
  placeholder?: string;
  onChange: (option: TableColumn) => void;
}

const EMPTY_OPTION: SelectFieldOption = { value: undefined, label: '-' };

function SelectField({ value, options, disabled, includeNone, placeholder, onChange }: SelectFieldProps) {
  if (includeNone && !options?.find((option: any) => option.value === undefined)) {
    options.unshift(EMPTY_OPTION);
  }

  const classNames: Record<string, (state: any) => string> = {
    control: (_: any): string => styles.control,
    menu: (state: any): string => `${state.isFocused && styles.focused} ${styles.menu}`,
    option: (state: any): string => `${state.isFocused && styles.focused} ${styles.option}`
  };

  const defaultValue = useMemo(() => {
    if (!options.length || !value) return null;
    const option = options.find((opt: any) => opt.value === value);
    if (option) return option;
    return options[0];
  }, [value, options]);

  return (
    <Select
      options={options}
      value={defaultValue}
      isDisabled={disabled}
      classNames={classNames}
      components={{ IndicatorSeparator: () => null }}
      onChange={(value: any) => onChange(value.value)}
      placeholder={placeholder ?? 'בחר...'}
    />
  );
}

SelectField.defaultProps = {
  disabled: false,
  includeNone: true
};

export default SelectField;
