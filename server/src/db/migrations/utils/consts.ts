import * as pg from "pg";

// Interfaces
interface Tables {
  users: string;
  workspaces: string;
  workspaceUsers: string;
  departments: string;
  departmentUsers: string;
  kasams: string;
  tasks: string;
  taskTypes: string;
  tags: string;
  tickets: string;
}
export interface AddColumnData {
  tableName: string;
  columnName: string;
  columnType: string;
  columnDefault: string;
}

export interface InitUserData {
  mi: string;
  firstName: string;
  lastName: string;
  workspaceId: string;
  workspaceName: string;
}

export const baseDBConfig: Omit<pg.ClientConfig, "database"> = {
  host: "localhost",
  user: "postgres",
  password: "postgres"
};

export const DBConfig: pg.ClientConfig = {
  ...baseDBConfig,
  database: "memo"
};

export const postgres = new pg.Client(baseDBConfig);
export const db = new pg.Client(DBConfig);

export const tables: Tables = {
  users: 'users',
  workspaces: 'workspaces',
  workspaceUsers: 'workspace_users',
  departments: 'departments',
  departmentUsers: 'department_users',
  kasams: 'kasams',
  tasks: 'tasks',
  taskTypes: 'task_types',
  tags: 'tags',
  tickets: 'tickets',
};

export const dependencies: Record<string, { name: string, path: string; }> = {
  migration: {
    name: 'migration-1.js',
    path: 'src/db/migrations/migration-1.js',
  },
  commands: {
    name: 'commands.js',
    path: 'src/db/migrations/utils/commands.js',
  },
  queries: {
    name: 'queries.js',
    path: 'src/db/migrations/utils/queries.js',
  },
  consts: {
    name: 'consts.js',
    path: 'src/db/migrations/utils/consts.js',
  },
  helpers: {
    name: 'helpers.js',
    path: 'src/db/migrations/utils/helpers.js',
  }
};