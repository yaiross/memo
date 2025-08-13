import * as DepartmentsService from 'services/departments-service';
import { useMemo, useContext } from "react";
import { DepartmentOverviewProps } from "components/general/DepartmentOverview/DepartmentOverview";
import { STATUS_COLORS, TASK_STATUSES } from 'generics/maps/status-maps';
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { useNavigate } from "react-router-dom";
import { DepartmentOverviewTask, UserDepartment } from "generics/interfaces/models/department";
import { Permissions } from "generics/enums/permissions-enums";
import useAPI from "hooks/useAPI";
import { TaskStatuses } from "generics/enums/status-enums";

function useDepartmentOverview({ disabled, departmentId }: DepartmentOverviewProps) {
  const { userWorkspace } = useContext(WorkspaceContext);
  const navigate = useNavigate();

  const { response: { data: department } } = useAPI(() => DepartmentsService.getDepartment(userWorkspace.id, departmentId));

  const hasContent: boolean = !!(department && department.overview.tasks.length > 0);
  const permission: Permissions | undefined = userWorkspace.departments.find((department: UserDepartment) => department.id === departmentId)?.permission;

  const chartData = useMemo(() => {
    if (!department) return;

    const data: Record<any, any> = {};
    department.overview.taskStats.forEach((overviewTask: DepartmentOverviewTask): void => {
      data[overviewTask.status] = overviewTask.total;
    });

    return {
      labels: Object.keys(data).map((status: string) => TASK_STATUSES[status as TaskStatuses]),
      datasets: [
        {
          data: Object.values(data),
          backgroundColor: Object.keys(data).map((status: string) => STATUS_COLORS[status]),
          hoverOffset: 4,
          tooltipTemplate: "<%= label %>"
        }
      ]
    };
  }, [department]);

  const handleDepartmentOverviewClick = (): void => {
    !disabled && navigate(`/workspaces/${department.workspaceId}/departments/${department.id}`);
  };

  return {
    chartData,
    hasContent,
    department,
    permission,
    handleDepartmentOverviewClick
  };
}

export default useDepartmentOverview;