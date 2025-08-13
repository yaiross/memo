import * as StringHelpers from '@/utils/string-helpers';
import * as NumberHelpers from '@/utils/number-helpers';
import * as ObjectHelpers from '@/utils/object-helpers';
import { DatabaseSession } from "@/db/database";
import { APIFilter, Filter } from "@/generics/interfaces/api-filter-interfaces";
import { camelizeKeys, decamelizeKeys, decamelize } from 'humps';
import { BaseModel } from "@/generics/classes/base-model";
import { QueryResult } from "pg";
import { ACTIONS_TO_SQL } from "@/generics/maps/api-filter-maps";
import { FilterSeparators } from "@/generics/enums/api-filter-enums";
import { CrudBaseError } from "@/errors/errors";

export abstract class CrudBase {
  static table = '';
  static idCol = 'id';
  static listQuery = '*';

  protected _session: DatabaseSession;

  constructor(record: any, session: DatabaseSession) {
    this._session = session;
  }

  protected init(record: any) {
    for (const key in record) {
      this[key] = record[key];
    }
  }

  public toJSON() {
    const data: Record<string, keyof this> = {};

    Object.keys(this).forEach((key: string) => {
      if (!key.startsWith("_")) {
        data[key] = this[key];
      }
    });

    return data;
  }

  // HELPERS
  private static buildFilter(filter: Filter): string {
    let value: any = filter.value;
    const column: string = decamelize(filter.column);

    if (value === undefined || value === null) {
      return `${column} IS NULL`;
    }

    value = StringHelpers.wrapValue(filter.value.toString());
    const action: string = ACTIONS_TO_SQL[filter.action];

    if (filter.action === "contains")
      value = `%${value}%`;

    return `${column} ${action} ${value}`;
  }

  private static buildFilters(filters: Filter[], filterSeparator: FilterSeparators = FilterSeparators.AND): string {
    return filters.map((filter) => this.buildFilter(filter)).join(` ${filterSeparator} `);
  }

  private static buildQuery(model: any, apiFilter: APIFilter = {}, baseCommand: string = 'SELECT'): string {
    const { limit, filters, order } = apiFilter;
    let listQuery = baseCommand;

    if (limit) {
      listQuery = `${listQuery} TOP ${limit}`;
    } else {
      listQuery = `${listQuery} ${model.listQuery}`;
    }

    listQuery = `${listQuery} FROM ${model.table}`;

    if (filters && Object.keys(filters).length > 0) {
      const filtersQuery: string = model.buildFilters(filters, apiFilter.filterSeparator);
      listQuery = `${listQuery} WHERE ${filtersQuery}`;
    }

    if (order) {
      let orderQuery = order;
      if (order.startsWith("-")) {
        orderQuery = `${order.substring(1)} desc`;
      }
      listQuery = `${listQuery} ORDER BY ${decamelize(orderQuery)}`;
    } else {
      listQuery = `${listQuery} ORDER BY id ASC`;
    }

    return listQuery;
  }

  // CRUD
  public async count(db: DatabaseSession): Promise<QueryResult> {
    /**
     * Counts records by table
     * @param {db}: DatabaseSession - The database session
     * @returns Promise<QueryResult>
     */

    try {
      const countQuery = `SELECT COUNT(*) AS total_rows FROM ${(this.constructor as typeof CrudBase).table}`;
      const count: QueryResult = await db.query(countQuery);
      return count;
    } catch (e: any) {
      console.error(`Error: CrudBase.count: ${e}`);
      throw new CrudBaseError(e.message);
    }
  }

  public static async find<T extends CrudBase>(db: DatabaseSession, apiFilter: number | APIFilter = {}): Promise<T | undefined> {
    /**
     * Finds the first record that matches the given query
     * @param {db}: DatabaseSession - The database session
     * @param {id}: Number - The id of the record to fetch
     * @returns Promise<T | undefined> - The fetched record
     */

    try {
      let findQuery = '';

      if (NumberHelpers.isNumber(apiFilter) && typeof apiFilter === 'number') {
        findQuery = `SELECT ${this.listQuery} FROM ${this.table} WHERE ${this.idCol} = '${apiFilter}'`;
      } else if (ObjectHelpers.isObject(apiFilter)) {
        findQuery = CrudBase.buildQuery(this, apiFilter as APIFilter);
      }

      const result: QueryResult = await db.query(findQuery);
      const existingRecord: Record<string, any> = result.rows[0];

      if (existingRecord) {
        const formattedRecord: Record<string, any> = camelizeKeys(existingRecord);
        const newRecord: T = new (this as any)(formattedRecord, db);
        return newRecord;
      }
    } catch (e: any) {
      console.error(`Error: CrudBase.find: ${e}`);
      throw new CrudBaseError(e.message);
    }
  }

  public static async list<T extends CrudBase>(db: DatabaseSession, apiFilter: APIFilter = {}): Promise<T[]> {
    /**
     * Gets all records that match the given query
     * @param {db}: DatabaseSession - The database session
     * @param {apiFilter}: APIFilter - The list filter params
     * @returns Promise<T[]> - The fetched records
     */

    try {
      const listQuery = CrudBase.buildQuery(this, apiFilter);
      const result: QueryResult = await db.query(listQuery);
      const existingRecords: Record<string, any>[] = result.rows;

      if (existingRecords.length >= 1) {
        const objects: T[] = [];
        for (const record of existingRecords) {
          const formattedRecord: Record<string, any> = camelizeKeys(record);
          const newRecord: T = new (this as any)(formattedRecord, db);
          objects.push(newRecord);
        }
        return objects;
      } else {
        return [];
      }
    } catch (e: any) {
      console.error(`Error: CrudBase.list: ${e}`);
      throw new CrudBaseError(e.message);
    }
  }

  public static async create<T extends CrudBase>(db: DatabaseSession, data: BaseModel<T>): Promise<T> {
    /**
     * Creates a new record of the parent class T
     * @param {db}: DatabaseSession - The database session
     * @param {data}: BaseModel - Create schema for the new record
     * @returns Promise<T> - The created record
     */

    try {
      if ('id' in data) delete data['id'];

      data = decamelizeKeys(data);
      const keys: string = Object.keys(data)
        .filter((key: string) => !key.startsWith('_'))
        .filter((key: string) => ![null, undefined].includes(data[key]))
        .join(", ");

      const values: string = Object.keys(data)
        .filter((key: string) => !key.startsWith('_'))
        .filter((key: string) => ![null, undefined].includes(data[key]))
        .map((key: string) => `${StringHelpers.wrapValue(typeof data[key] === 'object' ? JSON.stringify(data[key]) : data[key])}`)
        .join(", ");

      const insertQuery = `INSERT INTO ${this.table}(${keys}) VALUES (${values}) RETURNING id`;
      const result: QueryResult = await db.query(insertQuery);

      const findId: number = data[this.idCol] ?? result.rows[0].id;
      const createdRecord: T = await this.find(db, findId) as T;
      const formattedRecord: Record<string, any> = camelizeKeys(createdRecord);
      const newRecord: T = new (this as any)(formattedRecord, db);
      return newRecord;
    } catch (e: any) {
      console.error(`Error: CrudBase.create: ${e}`);
      throw new CrudBaseError(e.message);
    }
  }

  public async update<T extends CrudBase>(db: DatabaseSession, data: BaseModel<T>): Promise<T> {
    /**
     * Updates records by query
     * @param {db}: DatabaseSession - The database session
     * @param {data}: BaseModel - Update schema for the new record
     * @returns Promise<T> - The updated record
     */

    try {
      if ('id' in data) delete data['id'];
      data = decamelizeKeys(data);

      const values = Object.keys(data)
        .filter((key: string) => !key.startsWith('_'))
        .map((key: string) => `${key} = ${StringHelpers.wrapValue(data[key])}`)
        .join(", ");
      const updateQuery = `UPDATE ${(this.constructor as typeof CrudBase).table} SET ${values} WHERE id = ${this[(this.constructor as typeof CrudBase).idCol]} RETURNING id`;
      const result: QueryResult = await db.query(updateQuery);

      const createdRecordId: number = result.rows[0].id;
      return await (this.constructor as any).find(db, createdRecordId) as T;
    } catch (e: any) {
      console.error(`Error: CrudBase.update: ${e}`);
      throw new CrudBaseError(e.message);
    }
  }

  public async delete(db: DatabaseSession): Promise<void> {
    /**
     * Deletes records by query
     * @param {db}: DatabaseSession - The database session
     * @returns Promise<void>
     */

    try {
      const deleteQuery = `DELETE FROM ${(this.constructor as typeof CrudBase).table} WHERE id = ${this[(this.constructor as typeof CrudBase).idCol]}`;
      await db.query(deleteQuery);
    } catch (e: any) {
      console.error(`Error: CrudBase.delete: ${e}`);
      throw new CrudBaseError(e.message);
    }
  }
}