import { Router } from "express";
import specialityRouter from "../module/speciality/speciality.route";
import authRouter from "../module/auth/auth.route";
import userRouter from "../module/user/user.route";
import doctorRouter from "../module/doctor/doctor.route";
import adminRouter from "../module/admin/admin.route";

const router = Router();
router.use("/specialities", specialityRouter);
router.use("/auth", authRouter);
router.use("/users", userRouter);
router.use("/doctors", doctorRouter);
router.use("/admin", adminRouter);

export const indexRouter = router;
