import * as ObjectHelpers from 'utils/object-helpers';
import { useForm } from 'react-hook-form';
import { TableProps } from 'components/general/Table/Table';
import { TableAPI } from "components/general/Table/utils/types";
import { APIFilter, Filter, Response } from 'generics/interfaces/api';
import { useState, useEffect, useImperativeHandle, MouseEvent, useRef } from 'react';

function useTable<T extends Record<string, any>>({ api, onClick, canPerformClick, identifier, taskLocation }: TableProps<T>, ref: any) {
  // HOOKS
  const { control } = useForm();

  // STATE
  const [response, setResponse] = useState<Response<T[]> | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [activeListAction, setActiveListAction] = useState<number | null>(null);

  // CONSTANTS
  const data: T[] | undefined = response?.data ?? [];

  // SCROLL CONSTANTS
  const { workspaceId: userWorkspace, departmentId, tableName } = identifier ?? '';
  const taskLocationName = taskLocation ?? '';
  const SCROLL_KEY = `${userWorkspace}${departmentId}${tableName}${taskLocationName}ScrollPosition`;

  //SCROLL REF
  const tableBodyRef = useRef<any>(null);

  useImperativeHandle(ref, () => ({
    reFetch() {
      fetchData(api);
    }
  }));

  useEffect(() => {
    fetchData(api);
  }, [api]);

  // FETCHER
  const fetchData = async (api: TableAPI<T>, filters?: any): Promise<void> => {
    try {
      setLoading(true);

      const apiFilter: APIFilter = {
        filters: prepareFilters(filters)
      };
      const response = await api(apiFilter);
      setResponse(response as any);

      setLoading(false);
    } catch (e: any) {
      setLoading(false);
    }
  };

  // HANDLERS
  const handleRowClick = (e: MouseEvent, row: any): void => {
    if (canPerformClick && onClick) {
      onClick(e, row);
    }
  };

  const handleActionClick = (e: MouseEvent, action: any, row: any): void => {
    action.onClick(e, row);
  };

  const handleFilterChange = (): void => {
    fetchData(api, control._formValues.filters);
  };

  const handleListActionsClick = (e: MouseEvent, row: any): void => {
    e.stopPropagation();
    setActiveListAction(row.id === activeListAction ? null : row.id);
  };

  // HELPERS
  const prepareFilters = (filters: any): Filter[] => {
    if (!filters || ObjectHelpers.isEmpty(filters)) return [];

    return filters.map((filter: any): Filter => ({
      action: filter.action.value,
      column: filter.column.value.name,
      value: filter.value
    }));
  };

  //SCROLL SAVE
  const saveScrollPosition = (): any => {
    if (tableBodyRef.current) {
      const scrollTop = tableBodyRef.current.scrollTop;
      sessionStorage.setItem(SCROLL_KEY, scrollTop.toString());
    }
  };

  useEffect(() => {
    const scrollPosition = sessionStorage.getItem(SCROLL_KEY);
    if (scrollPosition && tableBodyRef.current) {
      tableBodyRef.current.scrollTop = parseInt(scrollPosition,) || 0;
    }
  }, [data]);


  return {
    data,
    loading,
    tableBodyRef,
    activeListAction,
    handleRowClick,
    handleActionClick,
    handleFilterChange,
    saveScrollPosition,
    handleListActionsClick
  };
};

export default useTable;