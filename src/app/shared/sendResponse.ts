import { Response } from "express";
interface IresponseData<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
}
export const sendResponse = async <T>(
  res: Response,
  responseData: IresponseData<T>,
) => {
  const { statusCode, message, success, data } = responseData;
  res.status(statusCode).json({
    statusCode,
    success,
    message,
    data,
  });
};
