import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";
import { authService } from "./auth.service";

const registerPatient = catchAsync(async (req, res) => {
  const result = await authService.registerPatient(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "patient created successfully",
    data: result,
  });
});
const loginUser = catchAsync(async (req, res) => {
  const result = await authService.loginUser(req.body);
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Loggeed in user successfully",
    data: result,
  });
});
export const authController = { registerPatient, loginUser };
