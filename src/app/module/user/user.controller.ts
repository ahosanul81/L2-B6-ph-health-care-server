import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import { userService } from "./user.service";

const createDoctor = catchAsync(async (req, res) => {
  console.log(req.body);
  const result = await userService.createDoctor(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Cretaed doctor successfully",
    data: result,
  });
});
export const userController = { createDoctor };
