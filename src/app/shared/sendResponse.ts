import { Response } from "express";
interface IresponseData<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
export const sendResponse = async <T>(
  res: Response,
  responseData: IresponseData<T>,
) => {
  const { statusCode, message, success, data, meta } = responseData;
  res.status(statusCode).json({
    statusCode,
    success,
    message,
    data,
    meta,
  });
};
