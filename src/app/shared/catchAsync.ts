import { Response, Request, NextFunction, RequestHandler } from "express";

export const catchAsync = (fn: RequestHandler) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fn(req, res, next);
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Failed to delete speciality",
        data: error.message,
      });
    }
  };
};
