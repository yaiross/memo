import { InputChangeEvent } from "generics/types/event-types";
import { useRef } from "react";
import { NumberFieldProps } from "components/fields/NumberField/NumberField";
import { FieldOutputTypes } from "generics/enums/field-enums";

function useNumberField({ max, outputType, onChange }: NumberFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleValueChange = (e: InputChangeEvent): void => {
    let returnValue: string | number = '';
    const value: string = e.target.value;

    if (value === '') {
      onChange && onChange('' as any);
      return;
    }

    const isNumber: boolean = Number(value) % 1 === 0;
    if (!isNumber && inputRef.current) {
      inputRef.current.value = '';
      return;
    };

    const inRange: boolean = max ? value.length <= max : true;
    if (outputType === FieldOutputTypes.STRING) {
      returnValue = value;
    } else {
      returnValue = Number(value);
    }

    if (inRange) {
      onChange && onChange(returnValue as any);
      return;
    }
  };

  return {
    inputRef,
    handleValueChange
  };
}

export default useNumberField;