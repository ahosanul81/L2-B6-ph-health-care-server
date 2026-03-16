import express from "express";
import { authController } from "./auth.controller";

const authRouter = express.Router();

authRouter.post("/register", authController.registerPatient);
authRouter.post("/login", authController.loginUser);

export default authRouter;
