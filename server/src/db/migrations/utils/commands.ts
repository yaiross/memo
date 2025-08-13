import * as readline from 'node:readline/promises';
import * as pg from "pg";
import { DBConfig, postgres, db, InitUserData, AddColumnData } from './consts';
import { getUserQuery, getWorkspaceQuery, getWorkspaceUserQuery } from './queries';
import { connectDatabase, fileCleanup, disconnectDatabase } from './helpers';

export async function createDatabase() {
  await connectDatabase(postgres);

  const dbExistsResult = await postgres.query(`SELECT datname FROM pg_catalog.pg_database WHERE lower(datname)=lower('${DBConfig.database}')`);
  if (dbExistsResult.rowCount === 0) {
    await postgres.query(`CREATE DATABASE ${DBConfig.database}`);
    console.log(`Successfully created database ${DBConfig.database}`);
  }

  await disconnectDatabase(postgres);
}

export async function initWorkspace(): Promise<void> {
  try {
    await connectDatabase(db);

    const prompter = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    const initWorkspaceData: InitUserData = {
      mi: await prompter.question('MI: '),
      firstName: await prompter.question('FIRST NAME: '),
      lastName: await prompter.question('LAST NAME: '),
      workspaceId: '',
      workspaceName: await prompter.question('WORKSPACE NAME: ')
    };

    const result: pg.QueryResult = await db.query(getWorkspaceQuery(initWorkspaceData));
    const workspaceId: number = result.rows[0].id;
    initWorkspaceData.workspaceId = String(workspaceId);

    const queryPromises = [
      await db.query(getWorkspaceUserQuery(initWorkspaceData))
    ];

    const userExistsQuery = `SELECT * FROM users WHERE mi = '${initWorkspaceData.mi}'`;
    const userExistsResult: pg.QueryResult = await db.query(userExistsQuery);
    if (userExistsResult.rowCount === 0) {
      queryPromises.push(await db.query(getUserQuery(initWorkspaceData)));
    } else {
      console.log(`*Notice*: User- ${initWorkspaceData.mi}, ${initWorkspaceData.firstName} ${initWorkspaceData.lastName} already exists.`);
    }

    await Promise.all(queryPromises);

    console.log(`
      Successfully initialized: [Workspace: name-${initWorkspaceData.workspaceName}] 
      for: [User: mi-${initWorkspaceData.mi}, name-${initWorkspaceData.firstName} ${initWorkspaceData.lastName}]
    `);

    await disconnectDatabase(db);
  } catch (err: any) {
    console.error('DB:', err);
  } finally {
    await fileCleanup();
  }
}

export async function truncateDatabase(): Promise<void> {
  try {
    await connectDatabase(db);
    await db.query(`
      DO $$
      DECLARE
        statements CURSOR FOR
          SELECT tablename FROM pg_tables
          WHERE tableowner = '${DBConfig.user}' AND schemaname = 'public';
      BEGIN
        FOR stmt IN statements LOOP
          EXECUTE 'TRUNCATE TABLE ' || quote_ident(stmt.tablename) || ' CASCADE;';
        END LOOP;
      END;
      $$ LANGUAGE plpgsql;
    `);
    console.log('Successfully truncated DB');
    await disconnectDatabase(db);
  } catch (err: any) {
    console.error('DB:', err);
  } finally {
    fileCleanup();
  }
}

export async function addColumn(): Promise<void> {
  const prompter = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  const columnData: AddColumnData = {
    tableName: await prompter.question('TABLE NAME: '),
    columnName: await prompter.question('COLUMN NAME: '),
    columnType: await prompter.question('COLUMN TYPE: '),
    columnDefault: await prompter.question('COLUMN DEFAULT: ')
  };
  try {
    await connectDatabase(db);
    await db.query(`
      ALTER TABLE ${columnData.tableName}
      ADD COLUMN ${columnData.columnName} ${columnData.columnType} DEFAULT ${columnData.columnDefault}
    `);
    console.log('Successfully truncated DB');
    await disconnectDatabase(db);
  } catch (err: any) {
    console.error('DB:', err);
  } finally {
    fileCleanup();
  }
}

export async function dropDatabase(): Promise<void> {
  try {
    await connectDatabase(postgres);
    await postgres.query(`DROP DATABASE ${DBConfig.database}`);
    await disconnectDatabase(postgres);
  } catch (err: any) {
    console.error('DB:', err);
  } finally {
    fileCleanup();
  }
}