import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { TableActionSubType, TableActionType, TableHeaderActionType } from "components/general/Table/utils/enums";
import { ReactNode } from "react";

export interface CellInfo<T = any> {
  object: T;
  value: any;
  error: boolean;
}

export interface Column {
  name: string;
  label?: ReactNode;
  value?: string;
  title: string;
  filter?: any;
}

export interface TableIdentifier {
  workspaceId: string | number;
  departmentId: string | number;
  tableName: string;
}

export interface TableColumn extends Column {
  sort?: boolean;
  sortName?: string;
  tooltip?: string;
  width?: string;
  render?: {
    (info: any): ReactNode;
  };
}

export interface TableHeaderAction {
  type?: TableHeaderActionType;
  label?: string;
  icon?: IconDefinition;
  className?: string;
  disabled?: boolean;
  onClick?: (key: any) => void;
}

//@ts-ignore
export interface Action<T extends Record<string, any> = any> {
  title: string;
  onClick: Function;
  icon?: IconDefinition;
  subType?: TableActionSubType;
  color?: string;
  styles?: string[];
}

export interface TableAction<T extends Record<string, any>> extends Action<T> {
  type: TableActionType;
}