import { Request } from 'express';
import { InsertDepartmentSchema } from "@/generics/classes/schemas/department-schemas";
import { Department } from "@/db/models/department-model";
import { InsertDepartmentUserSchema } from "@/generics/classes/schemas/department-user-schemas";
import { DepartmentUser } from "@/db/models/department-user-model";
import { Route } from "@/controllers/utils/route";
import { Onboarding, OnboardingDepartment, WorkspaceOnboardingData } from "@/generics/interfaces/onboarding-interfaces";
import { Permissions } from "@/generics/enums/permission-enums";
import { HTTPStatuses } from "@/generics/enums/http-enums";

export const completeWorkspaceOnboarding = Route(async (req: Request) => {
  const onboardingData: WorkspaceOnboardingData = req.body;

  await Promise.all(onboardingData.departments.map(async (department: OnboardingDepartment) => {
    const newDepartment = new InsertDepartmentSchema({
      ownerId: req.sender.mi,
      workspaceId: req.deps.workspace.id,
      title: department.title
    });
    const created = await Department.create<Department>(req.db, newDepartment);

    const newDepartmentUser = new InsertDepartmentUserSchema({
      userId: req.sender.mi,
      workspaceId: req.deps.workspace.id,
      departmentId: created.id,
      permissionLevel: Permissions.ADMIN
    });
    await DepartmentUser.create<DepartmentUser>(req.db, newDepartmentUser);
  }));

  const onboarding: Onboarding = { complete: true };
  const update = { onboarding };
  return req.deps.workspace.update(req.db, update);
}, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);
