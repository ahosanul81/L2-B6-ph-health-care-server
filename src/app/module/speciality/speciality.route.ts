import express from "express";
import { specialityController } from "./speciality.controller";
import { checkAuth } from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";
import { multerUpload } from "../../config/multer.config";
import { validateRequest } from "../../middleware/validateRequest";
import { specialtyValidation } from "./speciality.validation";
const specialityRouter = express.Router();

specialityRouter.post(
  "/add-speciality",
  checkAuth(Role.ADMIN, Role.DOCTOR, Role.SUPER_ADMIN),
  multerUpload.single("file"),
  validateRequest(specialtyValidation.createSpecialtyZodSchema),
  specialityController.createSpeciality,
);
specialityRouter.get("/", specialityController.getSpeciality);
specialityRouter.delete(
  "/delete-speciality/:id",
  specialityController.deleteSpeciality,
);

export default specialityRouter;
