import { useMemo, useState } from 'react';
import { Control, Controller, FieldValues, UseFieldArrayReturn, } from 'react-hook-form';
import SelectField from "components/fields/SelectField/SelectField";
import Button from "components/general/Button/Button";
import { Operators } from 'generics/enums/operator-enums';
import styles from 'components/general/Table/Plugins/Filter/Filter.module.scss';
import { Column, TableColumn } from 'components/general/Table/utils/interfaces';

interface FilterProps {
  columns: Column[];
  control: Control<any, any>;
  arrayControl: UseFieldArrayReturn<FieldValues, "filters", "id">;
  onFilter: () => void;
}

function Filter({ columns, control, arrayControl, onFilter }: FilterProps) {
  const [filteringByRange, setFilteringByRange] = useState<boolean>(false);

  const filters: Record<string, { value: Operators, label: string; }[]> = {
    number: [
      {
        value: Operators.EQUALS,
        label: 'שווה ל'
      },
      {
        value: Operators.NOT_EQUALS,
        label: 'שונה מ'
      },
      {
        value: Operators.MIN_MAX,
        label: 'בין'
      }
    ],
    text: [
      {
        value: Operators.EQUALS,
        label: 'שווה ל'
      },
      {
        value: Operators.NOT_EQUALS,
        label: 'שונה מ'
      },
      {
        value: Operators.CONTAINS,
        label: 'מכיל'
      }
    ]
  };

  const columnOptions: any[] = useMemo(() => {
    return columns.map((column: Column): any => ({
      value: column,
      label: column.title,
    }));
  }, [columns]);

  const handleOptionChange = (option: TableColumn, handler: (option: TableColumn) => void) => {
    setFilteringByRange(option.value == Operators.MIN_MAX);
    handler(option);
  };

  return (
    <div className={styles.filters}>
      {arrayControl.fields.map((_, index: number) => {
        return (
          <div className={styles.fields} key={index}>
            <Controller
              control={control}
              name={`filters.${index}.column`}
              defaultValue={{}}
              render={({ field: { onChange, value } }) => (
                <SelectField
                  value={value}
                  placeholder="סנן לפי..."
                  options={columnOptions}
                  onChange={(option: TableColumn) => handleOptionChange(option, onChange)}
                />
              )}
            />

            <Controller
              control={control}
              name={`filters.${index}.action`}
              defaultValue={{}}
              render={({ field: { onChange, value } }) => (
                <SelectField value={value} placeholder="סנן לפי..." options={filters.number} onChange={(option) => handleOptionChange(option, onChange)} />
              )}
            />

            <input {...control.register(`filters.${index}.value`)} />
            {filteringByRange && <input {...control.register(`filters.${index}.value`)} />}
          </div>
        );
      })}
      <Button onClick={() => onFilter()}>סנן</Button>
    </div>
  );
}

export default Filter;