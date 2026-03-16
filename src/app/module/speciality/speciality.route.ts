import express from "express";
import { specialityController } from "./speciality.controller";
const specialityRouter = express.Router();

specialityRouter.post("/add-speciality", specialityController.createSpeciality);
specialityRouter.get("/", specialityController.getSpeciality);
specialityRouter.delete(
  "/delete-speciality/:id",
  specialityController.deleteSpeciality,
);

export default specialityRouter;
