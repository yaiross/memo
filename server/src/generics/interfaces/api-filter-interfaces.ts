import { FilterActions, FilterSeparators } from "@/generics/enums/api-filter-enums";

// @TODO - make it generic
export interface APIFilter {
  filterSeparator?: FilterSeparators;
  filters?: Filter[];
  limit?: number;
  order?: string;
}

export interface Filter {
  column: string;
  value: string | number | boolean;
  action: FilterActions;
}