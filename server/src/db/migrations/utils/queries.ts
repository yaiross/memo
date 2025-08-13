import { tables, InitUserData } from './consts';
import { getPostgresDate, getRandomColor } from './helpers';

export function getUserQuery(data?: InitUserData): string {
  const userQuery = `
    INSERT INTO ${tables.users} 
      (
        mi,
        is_admin,
        first_name,
        last_name,
        meta,
        permissions,
        created_at
      ) VALUES (
        '${data?.mi}',
        FALSE,
        '${data?.firstName}',
        '${data?.lastName}',
        '{"default_workspace_id":${data?.workspaceId},"default_department_id":null}',
        '{"can_exist":true}',
        '${getPostgresDate()}'
      )
  `.trim();

  return userQuery;
}

export function getWorkspaceQuery(data?: InitUserData): string {
  const workspaceQuery = `
    INSERT INTO ${tables.workspaces} 
      (
        owner_id,
        title,
        onboarding,
        meta,
        created_at
      ) VALUES (
        '${data?.mi}',
        '${data?.workspaceName}',
        '{"complete":false}',
        '{"color":"${getRandomColor()}"}',
        '${getPostgresDate()}'
      )
      RETURNING id
  `.trim();

  return workspaceQuery;
}

export function getWorkspaceUserQuery(data?: InitUserData): string {
  const workspaceUserQuery = `
    INSERT INTO ${tables.workspaceUsers}
      (
        user_id,
        workspace_id,
        permission_level,
        created_at
      ) VALUES (
        '${data?.mi}',
        '${data?.workspaceId}',
        'admin',
        '${getPostgresDate()}'
      )
  `.trim();

  return workspaceUserQuery;
}