import { db } from './utils/consts';
import { connectDatabase, disconnectDatabase, fileCleanup } from './utils/helpers';
import { createDatabase } from './utils/commands';

export async function migrateDatabase() {
  await createDatabase();
  await connectDatabase(db);

  try {
    // CREATE TYPES
    const taskStatusesName = 'taskstatuses';
    const existsResult1 = await db.query(`SELECT 1 FROM pg_type WHERE typname = '${taskStatusesName}'`);

    if (existsResult1.rowCount === 0) {
      const TASK_STATUS_TYPE_QUERY = `
        CREATE TYPE ${taskStatusesName} as ENUM ('open', 'ongoing', 'void', 'finished', 'closed')
      `;
      await db.query(TASK_STATUS_TYPE_QUERY);
      console.log(`${taskStatusesName} type created`);
    } else {
      console.log(`${taskStatusesName} type already created`);
    }

    const permissionsName = 'permissions';
    const existsResult2 = await db.query(`SELECT 1 FROM pg_type WHERE typname = '${permissionsName}'`);

    if (existsResult2.rowCount === 0) {
      const PERMISSIONS_TYPE_QUERY = `
        CREATE TYPE ${permissionsName} as ENUM ('read', 'write', 'admin')
      `;
      await db.query(PERMISSIONS_TYPE_QUERY);
      console.log(`${permissionsName} type created`);
    } else {
      console.log(`${permissionsName} type already created`);
    }

    const taskLocationsName = 'tasklocations';
    const existsResult3 = await db.query(`SELECT 1 FROM pg_type WHERE typname = '${taskLocationsName}'`);

    if (existsResult3.rowCount === 0) {
      const TASK_LOCATIONS_TYPE_QUERY = `
        CREATE TYPE ${taskLocationsName} as ENUM ('board', 'backlog', 'archive')
      `;
      await db.query(TASK_LOCATIONS_TYPE_QUERY);
      console.log(`${taskLocationsName} type created`);
    } else {
      console.log(`${taskLocationsName} type already created`);
    }

    // CREATE TABLES
    const USERS_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        mi INT NOT NULL,
        is_admin BOOLEAN DEFAULT FALSE,
        first_name VARCHAR(255) NOT NULL,
        last_name VARCHAR(255) NOT NULL,
        meta JSONB DEFAULT '{}',
        permissions JSONB DEFAULT '{}',
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )  
    `.trim();
    await db.query(USERS_TABLE_QUERY);
    console.log("Users created");

    const WORKSPACES_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS workspaces (
        id SERIAL PRIMARY KEY,
        owner_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        onboarding JSONB DEFAULT '{}',
        meta JSONB DEFAULT '{}',
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )
    `.trim();
    await db.query(WORKSPACES_TABLE_QUERY);
    console.log("Workspaces created");

    const DEPARTMENTS_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS departments (
        id SERIAL PRIMARY KEY,
        owner_id INT NOT NULL,
        workspace_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        onboarding JSONB DEFAULT '{}',
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )  
    `.trim();
    await db.query(DEPARTMENTS_TABLE_QUERY);
    console.log("Departments created");

    const WORKSPACE_USERS_TABLE_QUERY = `
    CREATE TABLE IF NOT EXISTS workspace_users (
      id SERIAL PRIMARY KEY,
      user_id INT NOT NULL,
      workspace_id INT NOT NULL,
      permission_level Permissions NOT NULL,
      created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
    )  
  `.trim();
    await db.query(WORKSPACE_USERS_TABLE_QUERY);
    console.log("WorkspaceUsers created");

    const DEPARTMENT_USERS_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS department_users (
        id SERIAL PRIMARY KEY,
        user_id INT NOT NULL,
        workspace_id INT NOT NULL,
        department_id INT NOT NULL,
        permission_level Permissions NOT NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )  
    `.trim();
    await db.query(DEPARTMENT_USERS_TABLE_QUERY);
    console.log("DepartmentUsers created");

    const TASKS_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        owner_id INT NOT NULL,
        assignee_id INT DEFAULT NULL,
        department_id INT NOT NULL,
        task_type_id INT NOT NULL,
        tag_ids JSONB DEFAULT NULL,
        status TaskStatuses NOT NULL,
        description TEXT DEFAULT NULL,
        location TaskLocations NOT NULL,
        due_date TIMESTAMPTZ DEFAULT NULL,
        meta JSONB DEFAULT '{}',
        files JSONB DEFAULT NULL,
        priority INT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
        closed_at TIMESTAMPTZ DEFAULT NULL
      )  
    `.trim();
    await db.query(TASKS_TABLE_QUERY);
    console.log("Tasks created");

    const TASK_MESSAGES_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS task_messages (
        id SERIAL PRIMARY KEY,
        sender_id INT NOT NULL,
        task_id INT NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )
    `.trim();
    await db.query(TASK_MESSAGES_TABLE_QUERY);
    console.log("TaskMessages created");

    const TAGS_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS tags (
        id SERIAL PRIMARY KEY,
        department_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )  
    `.trim();
    await db.query(TAGS_TABLE_QUERY);
    console.log("Tags created");

    const TASK_TYPES_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS task_types (
        id SERIAL PRIMARY KEY,
        department_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )
    `.trim();
    await db.query(TASK_TYPES_TABLE_QUERY);
    console.log("TaskTypes created");

    const KASAMS_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS kasams (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )  
    `.trim();
    await db.query(KASAMS_TABLE_QUERY);
    console.log("Kasams created");

    const TICKETS_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS TICKETS (
        id SERIAL PRIMARY KEY,
        user_id INT NOT NULL,
        workspace_id INT NOT NULL,
        department_id INT DEFAULT NULL,
        contact_phone VARCHAR(255) DEFAULT NULL,
        contact_name VARCHAR(255) DEFAULT NULL,
        description TEXT NOT NULL,
        status TaskStatuses NOT NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )  
    `.trim();
    await db.query(TICKETS_TABLE_QUERY);
    console.log("Tickets created");

    const NOTIFICATIONS_TABLE_QUERY = `
      CREATE TABLE IF NOT EXISTS notifications (
        id SERIAL PRIMARY KEY,
        workspace_id INT NOT NULL,
        department_id INT DEFAULT NULL,
        user_id INT DEFAULT NULL,
        description TEXT NOT NULL,
        seen BOOLEAN DEFAULT FALSE,
        endpoint VARCHAR(255) DEFAULT NULL,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )  
    `.trim();
    await db.query(NOTIFICATIONS_TABLE_QUERY);
    console.log("Notifications created");

  } catch (err: any) {
    console.error('DB:', err);
  }

  await fileCleanup();
  await disconnectDatabase(db);
}

migrateDatabase();