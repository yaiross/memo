import { Control, FieldValues, useFieldArray } from "react-hook-form";
import { useEffect } from "react";
import { AppArrayFieldDef } from "generics/types/form-types";
import styles from './FieldRepeater.module.scss';
import FieldRepeat from "components/forms/utils/components/FieldRepeater/FieldRepeat/FieldRepeat";

interface FieldRepeaterProps<T extends FieldValues, U> {
  field: AppArrayFieldDef<U, T>;
  children: JSX.Element;
  control: Control<any, any>;
  className?: string;
}

const MIN_FIELDS = 1;

function FieldRepeater<T extends FieldValues, U>({ field, control, children }: FieldRepeaterProps<T, U>) {
  const { fields, append, remove } = useFieldArray({ name: field.name, control });

  const canDeleteField: boolean = fields.length > MIN_FIELDS;

  const transformChildren = (children: any, fieldIndex: number): any => {
    if (children.props.children) {
      children.props.children.forEach((child: any): void => {
        return transformChildren(child, fieldIndex);
      });
    }

    if (children.props.field) {
      if (!children.props.field.name.includes(".")) {
        children.props.field.name = `${field.name}.${fieldIndex}.${children.props.field.name}`;
      }
    }
    return children;
  };

  // Initialize with one repetition
  useEffect(() => {
    if (fields.length === 0) {
      const nextIndex = fields.length;
      const child: any = transformChildren(children, nextIndex);
      append(child);
    }
  }, []);

  const handleAddClick = (): void => {
    const nextIndex = fields.length;
    const child: any = transformChildren(children, nextIndex);
    append(child);
  };

  const handleDeleteClick = (key: number): void => {
    remove(key);
  };

  return (
    <div className={`${styles.fieldRepeater}`}>
      <span className={styles.header}>{field.header}</span>

      <div className={styles.wrapper}>
        {fields.map((field: any, index: number) => (
          <FieldRepeat
            id={index}
            key={index}
            canDelete={canDeleteField}
            onDelete={handleDeleteClick}
          >
            {field}
          </FieldRepeat>
        ))}
        <div className={styles.plus} onClick={handleAddClick}>הוספה</div>
      </div>
    </div>
  );
}

export default FieldRepeater;