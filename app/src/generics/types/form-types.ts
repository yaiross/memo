import { Directions } from "generics/enums/direction-enums";
import { FieldOutputTypes, FieldTypes, FileTypes } from "generics/enums/field-enums";
import { InputKeyboardEvent } from "generics/types/event-types";
import { Children } from "generics/types/global-types";
import { ForwardRefExoticComponent, ReactNode } from "react";
import { FieldValues, RegisterOptions } from "react-hook-form";

export type FieldComponent = ForwardRefExoticComponent<any> | { (props: any): JSX.Element; };

export type Rules = Omit<RegisterOptions, 'valueAsNumber' | 'valueAsDate' | 'setvalueAs' | 'disabled'>;

export interface OnChangeParams<Field, Form extends FieldValues = any> {
  value: Field;
  formValues?: Form;
}

export interface FieldOption {
  value: any;
  icon?: ReactNode;
  title: Children;
  render?: ReactNode;
  disabled?: boolean;
}

export type AppFormDef<Form extends FieldValues> = {
  [key in keyof Form]: Form[key] extends Array<infer U extends FieldValues>
  ? AppArrayFieldDef<Form[key], U, key>
  : AppFieldDef<Form[key], string, Form>;
};

export type ArrayKeys<T extends FieldValues> = {
  [K in keyof T]: T[K] extends (infer U)[] ? (U extends object ? K : never) : never;
}[keyof T];

export type AppArrayFieldDef<FieldType, Form extends FieldValues, Title = string,> = BaseFieldDef<FieldType, Title> & { children: AppFormDef<Form>; };

export interface AppFieldDef<FieldType, Title = string, Form extends FieldValues = any> extends BaseFieldDef<FieldType, Title> {
  ref?: any;
  includeNone?: boolean;
  outputType?: FieldOutputTypes;
  max?: number;
  options?: { (): Promise<any> | FieldOption[]; } | FieldOption[] | Record<string, any>;
  placeholder?: string;
  type: FieldTypes;
  disabled?: boolean;
  preview?: boolean;
  fileType?: FileTypes;
  direction?: Directions;
  autoResize?: boolean;
  multiple?: boolean;
  onChange?: { (props: OnChangeParams<FieldType, Form>): any; };
  onKeyDown?: { (props: InputKeyboardEvent): any; };
}

export interface BaseFieldDef<FieldType, Title = string> {
  name: Title;
  value?: FieldType;
  rules?: Rules;
  className?: string;
  header?: string;
  subTitle?: string;
}