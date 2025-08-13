import * as ObjectHelpers from '@/utils/object-helpers';
import { Request } from 'express';
import { Tag } from "@/db/models/tag-model";
import { InsertTagSchema, TagSchema } from "@/generics/classes/schemas/tag-schemas";
import { Route } from "@/controllers/utils/route";
import { HTTPStatuses } from "@/generics/enums/http-enums";
import { APIFilter } from "@/generics/interfaces/api-filter-interfaces";
import { FilterActions } from "@/generics/enums/api-filter-enums";

export const listTags = Route(async (req: Request) => {
  let apiFilter: APIFilter = req.query;
  if (ObjectHelpers.isEmpty(apiFilter)) {
    apiFilter = {
      filters: [{
        column: 'department_id',
        value: req.deps.department.id,
        action: FilterActions.EQUALS,
      }]
    };
  }
  return await Tag.list<Tag>(req.db, apiFilter);
}, TagSchema);

export const getTag = Route(async (req: Request) => {
  return req.deps.tag;
}, TagSchema);

export const createTag = Route(async (req: Request) => {
  const newTag = new InsertTagSchema({
    departmentId: req.deps.department.id,
    title: req.body.title
  });
  return await Tag.create<Tag>(req.db, newTag);
}, TagSchema);

export const updateTag = Route(async (req: Request) => {
  const tag: Tag = req.deps.tag;
  return await tag.update<Tag>(req.db, req.body);
}, TagSchema);

export const deleteTag = Route(async (req: Request) => {
  const tag: Tag = req.deps.tag;
  await tag.delete(req.db);
}, undefined, HTTPStatuses.HTTP_204_NO_CONTENT);