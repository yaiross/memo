import { Request, Response, NextFunction, Router } from 'express';

export function wrapAsyncHandlers(router: Router): void {
  router.stack.forEach((layer: any) => {
    if (layer.handle.stack) {
      wrapAsyncHandlers(layer.handle);
    }

    if (layer.route) {
      layer.route.stack.forEach((routeHandler: any): void => {
        routeHandler.handle = asyncHandler(routeHandler.handle);
      });
    }
  });
};

const asyncHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction): void => {
  Promise.resolve(fn(req, res, next)).catch(next);
};