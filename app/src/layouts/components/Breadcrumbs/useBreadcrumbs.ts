import * as TasksService from 'services/tasks-service';
import * as StringHelpers from 'utils/string-helpers';
import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect, useMemo, useState } from "react";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import useCurrentPath from "hooks/useCurrentPath";
import { Task } from "generics/interfaces/models/task";

function useBreadcrumbs() {
  const { userWorkspace } = useContext(WorkspaceContext);
  const currentPath = useCurrentPath();
  const navigate = useNavigate();
  const params = useParams();

  const departmentId: number = Number(params.department);
  const taskId: number = Number(params.task);
  const crumbs: string[] = currentPath.split('/').filter((crumb: string) => crumb);

  const [task, setTask] = useState<Task | null>(null);

  const NAMESPACES: Record<string, any> = {
    'workspaces': userWorkspace,
    'departments': userWorkspace.departments.find((d) => d.id === departmentId),
    'tasks': task
  };

  const NAMESPACE_TRANSLATIONS: Record<string, any> = {
    'user': 'משתמש',
    'tags': 'תגיות',
    'tasks': 'משימות',
    'about': 'אודות',
    'contact': 'צור קשר',
    'settings': 'הגדרות',
    'departments': 'תחומים',
    'permissions': 'הרשאות',
    'task-types': 'סוגי משימות',
    'workspaces': 'סביבות עבודה'
  };

  const breadcrumbs: string[] = useMemo(() => {
    const segments: string[] = [];

    crumbs.forEach((crumb: string, index: number): void => {
      const isNumber: boolean = Boolean(Number(crumb));
      if (isNumber) {
        const namespace: string = crumbs[index - 1];
        const name: string = NAMESPACES[namespace]?.title ?? NAMESPACES[namespace]?.description;
        const formattedName: string = StringHelpers.ellipsis(name, 20, 1) ?? '';
        segments.push(formattedName);
      } else {
        const translatedNamespace: string = NAMESPACE_TRANSLATIONS[crumb];
        segments.push(translatedNamespace);
      }
      segments.push('/');
    });

    const formattedSegments: string[] = segments.slice(0, segments.length - 1);
    return formattedSegments;
  }, [currentPath, userWorkspace, task]);

  useEffect(() => {
    if (taskId) {
      // Prevents previous task from displaying if task has changed relative to prior state
      if (taskId !== task?.id) {
        setTask(null);
      }
      fetchTask();
    }
  }, [currentPath]);

  const fetchTask = async (): Promise<void> => {
    const { data: task } = await TasksService.getTask(userWorkspace.id, departmentId, taskId);
    setTask(task);
  };

  const handleCrumbClick = (crumb: string): void => {
    const pathArray: string[] = currentPath.split('/').filter((substring: string) => Boolean(substring));
    const endpoint: string | undefined = Object.keys(NAMESPACE_TRANSLATIONS).filter((key: string) => NAMESPACE_TRANSLATIONS[key] === crumb)[0];

    let endpointIndex: number = 0;
    if (!endpoint) {
      endpointIndex = breadcrumbs.join('').split('/').indexOf(crumb);
    } else {
      endpointIndex = pathArray.indexOf(endpoint);
    }

    const isCurrentEndpoint: boolean = endpointIndex === breadcrumbs.length - 1;
    if (isCurrentEndpoint) return;

    let path: string = `/${pathArray.slice(0, endpointIndex + 1).join('/')}`;

    // Redirect to departments if tasks is clicked
    if (path.endsWith('tasks')) {
      path = path.slice(0, path.lastIndexOf('/'));
    }
    if (path.endsWith('workspaces')) {
      path = '/';
    }
    navigate(path);
  };

  return {
    breadcrumbs,
    handleCrumbClick
  };
}

export default useBreadcrumbs;