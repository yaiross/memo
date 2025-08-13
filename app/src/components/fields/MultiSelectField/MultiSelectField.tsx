import Select from "react-select";
import { TableColumn } from "components/general/Table/utils/interfaces";
import { useMemo } from "react";
import styles from './MultiSelectField.module.scss';

interface MultiSelectFieldProps {
  value: any;
  options?: any;
  placeholder?: string;
  onChange: (option: TableColumn) => void;
}

function MultiSelectField({ value, options, placeholder, onChange }: MultiSelectFieldProps) {
  const classNames: Record<string, (state: any) => string> = {
    control: (_: any): string => styles.control,
    menu: (state: any): string => `${state.isFocused && styles.focused} ${styles.menu}`,
    option: (state: any): string => `${state.isFocused && styles.focused} ${styles.option}`
  };

  const defaultValue = useMemo(() => {
    if (!options.length || !value) return null;

    const defaultOptions = options.filter((opt: any) => value.includes(opt.value));
    if (defaultOptions) return defaultOptions;

    return null;
  }, [value, options]);

  return (
    <Select
      isMulti
      options={options}
      value={defaultValue}
      classNames={classNames}
      components={{ IndicatorSeparator: () => null }}
      onChange={(values: any) => onChange(values.map((value: any) => value.value))}
      placeholder={placeholder ?? 'בחר...'}
    />
  );
}

export default MultiSelectField;
