import { Router } from "express";
import specialityRouter from "../module/speciality/speciality.route";
import authRouter from "../module/auth/auth.route";

const router = Router();
router.use("/specialities", specialityRouter);
router.use("/auth", authRouter);

export const indexRouter = router;
