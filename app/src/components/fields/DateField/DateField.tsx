import { InputChangeEvent } from "generics/types/event-types";
import { AppFieldDef } from "generics/types/form-types";
import { useMemo, useState } from "react";

export interface DateFieldProps extends Partial<AppFieldDef<any>> { }

function DateField({ value, onChange }: DateFieldProps) {
  const [currentValue, setCurrentValue] = useState<string | undefined>(undefined);

  const defaultValue: string | undefined = useMemo(() => {
    if (value) {
      const valueAsDate: Date = new Date(value);
      const year: number = valueAsDate.getFullYear();
      const monthBuffer = 1;
      const month: number = valueAsDate.getMonth() + monthBuffer;
      const monthFormatted: string | number = month < 10 && month > 0 ? `0${month}` : month;
      const day: number = valueAsDate.getDate();
      const dayFormatted: string | number = day < 10 && day > 0 ? `0${day}` : day;
      const valueFormatted: string = `${year}-${monthFormatted}-${dayFormatted}`;
      return valueFormatted;
    }
  }, [value]);

  const handleDateChange = (e: InputChangeEvent): void => {
    setCurrentValue(e.target.value);
    onChange && onChange(e.target.value as any);
  };

  return (
    <input
      type="date"
      value={currentValue ?? defaultValue}
      onChange={handleDateChange}
    />
  );
}

export default DateField;