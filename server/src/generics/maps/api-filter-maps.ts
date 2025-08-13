import { FilterActions } from "@/generics/enums/api-filter-enums";

export const ACTIONS_TO_SQL: Record<FilterActions, string> = {
  [FilterActions.CONTAINS]: 'like',
  [FilterActions.EQUALS]: '=',
  [FilterActions.NOT_EQUALS]: '!=',
  [FilterActions.GT]: ">",
  [FilterActions.LT]: "<",
  [FilterActions.GE]: ">=",
  [FilterActions.LE]: "<="
};