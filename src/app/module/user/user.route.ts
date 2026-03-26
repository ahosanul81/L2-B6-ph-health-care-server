import express from "express";
import { userController } from "./user.controller";
import { validateRequest } from "../../middleware/validateRequest";
import { userValidation } from "./user.validation";

const userRouter = express.Router();

userRouter.post(
  "/create-doctor",
  validateRequest(userValidation.createDoctor),
  userController.createDoctor,
);
// userRouter.post("/login", authController.loginUser);

export default userRouter;
