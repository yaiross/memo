import { Request } from 'express';
import { Route } from "@/controllers/utils/route";
import { DepartmentOnboardingData, Onboarding, OnboardingTag, OnboardingTaskType } from "@/generics/interfaces/onboarding-interfaces";
import { InsertTaskTypeSchema } from "@/generics/classes/schemas/task-type-schemas";
import { TaskType } from "@/db/models/task-type-model";
import { InsertTagSchema } from "@/generics/classes/schemas/tag-schemas";
import { Tag } from "@/db/models/tag-model";
import { HTTPStatuses } from "@/generics/enums/http-enums";

export const completeDepartmentOnboarding = Route(async (req: Request) => {
  const onboardingData: DepartmentOnboardingData = req.body;

  await Promise.all(onboardingData.taskTypes.map(async (taskType: OnboardingTaskType) => {
    const newTaskType = new InsertTaskTypeSchema({
      departmentId: req.deps.department.id,
      title: taskType.title,
      tagIds: undefined,
    });
    await TaskType.create<TaskType>(req.db, newTaskType);
  }));

  await Promise.all(onboardingData.tags.map(async (tag: OnboardingTag) => {
    const newTag = new InsertTagSchema({
      departmentId: req.deps.department.id,
      title: tag.title
    });
    await Tag.create<Tag>(req.db, newTag);
  }));

  const onboarding: Onboarding = { complete: true };
  const update = { onboarding };
  return req.deps.department.update(req.db, update);
}, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);
