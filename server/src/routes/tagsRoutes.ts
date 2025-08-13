import * as Deps from '@/routes/dependencies/dependencies';
import * as Controller from '@/controllers/tagsController';
import { Router } from 'express';
import departmentAdminGuard from "@/middleware/departmentAdminGuard";

const tagsRouter = Router();

tagsRouter.get('', Controller.listTags);
tagsRouter.post('', departmentAdminGuard, Controller.createTag);
tagsRouter.get('/:tagId', Deps.depTag, Controller.getTag);
tagsRouter.put('/:tagId', departmentAdminGuard, Deps.depTag, Controller.updateTag);
tagsRouter.delete('/:tagId', departmentAdminGuard, Deps.depTag, Controller.deleteTag);

export default tagsRouter;