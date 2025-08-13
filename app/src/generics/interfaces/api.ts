export interface Response<T = any> {
  data: T;
  meta: Record<string, any>;
}

export interface APIFilter {
  limit?: number;
  filters?: Filter[];
  order?: string;
}

export interface Filter {
  column: string;
  value: string | number | boolean;
  action: FilterActions;
}

export enum FilterActions {
  CONTAINS = 'contains',
  EQUALS = 'equals',
  NOT_EQUALS = 'notEquals',
  GT = 'gt',
  LT = 'lt',
  GE = 'ge',
  LE = 'LE'
}
