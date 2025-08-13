import useTable from "./useTable";
import styles from './Table.module.scss';
import { MouseEvent, forwardRef } from 'react';
import Button from "components/general/Button/Button";
import { APIFilter, Response } from 'generics/interfaces/api';
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import InputField from "components/fields/InputField/InputField";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import ActionSelector from "components/general/ActionSelector/ActionSelector";
import { TableActionSubType, TableActionType, TableHeaderActionType } from "components/general/Table/utils/enums";
import { TableHeaderAction, TableAction, TableColumn, TableIdentifier } from 'components/general/Table/utils/interfaces';
import { IconDefinition, faFileExport, faPlus } from "@fortawesome/free-solid-svg-icons";

export interface TableProps<P extends Record<string, any>> {
  identifier?: any;
  taskLocation?: string;
  className?: string;
  minHeight?: number;
  maxHeight?: number;
  headerActions?: TableHeaderAction[];
  actions?: any | TableAction<P>[];
  columns: TableColumn[];
  enableFilter?: boolean;
  canPerformClick?: boolean;
  onClick?: (e: MouseEvent, row: any) => void;
  api: (filter: APIFilter) => Promise<Response<P[]>> | Promise<Response<P[]>[]>;
}

const Table = forwardRef(<T extends Record<string, any>>(props: TableProps<T>, ref: any) => {
  const { columns, actions, className, minHeight, maxHeight, headerActions, enableFilter } = props;
  const {
    data,
    loading,
    tableBodyRef,
    activeListAction,
    handleRowClick,
    handleActionClick,
    handleFilterChange,
    saveScrollPosition,
    handleListActionsClick
  } = useTable(props, ref);

  const listActions: any[] | undefined = actions?.filter((action: any) => action.type === TableActionType.LIST);

  return (
    <div className={`${styles.tableContainer} ${className}`}>
      {headerActions && (
        <div className={styles.tableHeader}>
          {headerActions?.map((headerAction: TableHeaderAction, index: number) => {
            if (headerAction.type === TableHeaderActionType.BUTTON) {
              return (
                <Button className={`${styles.tableHeaderButton} ${headerAction.className}`} disabled={headerAction.disabled} key={index} onClick={headerAction.onClick}>
                  <FontAwesomeIcon icon={faPlus} />
                  <span>{headerAction.label}</span>
                </Button>
              );
            }
          })}

          {enableFilter && <InputField className={styles.searchField} onChange={handleFilterChange} />}

          <div className={styles.iconContainer}>
            {headerActions.map((headerAction: TableHeaderAction, index: number) => {
              if (headerAction.type === TableHeaderActionType.ICON) {
                return (
                  <div className={styles.link} key={index} onClick={headerAction.onClick}>
                    <FontAwesomeIcon className={headerAction.className} icon={headerAction.icon as IconDefinition} />
                    <span className={headerAction.className}>{headerAction.label}</span>
                  </div>
                );
              }
            })}
          </div>
        </div>
      )}

      <table>
        <thead>
          <tr>
            {columns.map((column: TableColumn, index: number) => (
              <th className={styles.columnTitleCell} style={{ width: column.width ?? 'auto' }} key={index}>{column.title}</th>
            ))}
            {listActions && listActions.length > 0 && (
              <th className={styles.actionCell}></th>
            )}
          </tr>
        </thead>

        {data.length === 0 && loading ? (
          <div className={`${styles.loading} ${styles.noContent}`}>
            <FontAwesomeIcon icon={faSpinner} spin />
          </div>
        ) : data.length === 0 ? (
          <div className={styles.noContent}>
            לא נמצאו רשומות
          </div>
        ) : (
          <tbody ref={tableBodyRef} onScroll={saveScrollPosition} style={{ minHeight: minHeight, maxHeight: maxHeight }}>
            {data.map((row: T, index: number) => {
              return (
                <tr key={index}  >
                  {columns.map((column: TableColumn, index: number) => {
                    const cellValue: any = column.render ? column.render(row) : row[column.name];
                    return (
                      <td key={index}
                        style={{ width: column.width ?? 'auto' }}
                        onClick={(e: MouseEvent) => handleRowClick(e, row)}>
                        {cellValue ?? '-'}
                      </td>
                    );
                  })}
                  {listActions && listActions.length > 0 && (
                    <td className={styles.actionCell} onClick={(e: MouseEvent) => handleListActionsClick(e, row)}>
                      <ActionSelector />
                      {row.id === activeListAction && (
                        <div className={styles.actionListDropdown}>
                          {listActions.map((action: any, index: number) => {
                            if (action.subType === TableActionSubType.STATIC) {
                              return (
                                <span className={styles.actionOption}
                                  key={index}
                                  onClick={(e: MouseEvent) => handleActionClick(e, action, row)}>
                                  <FontAwesomeIcon color={action.color} icon={action.icon} />
                                  <p>{action.title}</p>
                                </span>
                              );
                            };
                          })}
                          <div className={styles.sendTo}>
                            <FontAwesomeIcon icon={faFileExport} />
                            <p>...שלח אל</p>
                          </div>
                          {listActions.map((action: any, index: number) => {
                            if (action.subType === TableActionSubType.DYNAMIC) {
                              return (
                                <span className={styles.actionOption}
                                  key={index}
                                  onClick={(e: MouseEvent) => handleActionClick(e, action, row)}>
                                  <FontAwesomeIcon icon={action.icon} />
                                  <p>{action.title}</p>
                                </span>
                              );
                            };
                          })}
                        </div>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        )}
      </table>
    </div>
  );
});

Table.defaultProps = {
  enableFilter: true,
  canPerformClick: true
};

export default Table;