/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response } from "express";
import { specialityService } from "./speciality.service";
import { catchAsync } from "../../shared/catchAsync";
import { sendResponse } from "../../shared/sendResponse";

const createSpeciality = async (req: Request, res: Response) => {
  console.log(req.body);
  const payload = { ...req.body, icon: req.file?.path };
  try {
    const result = await specialityService.createSpeciality(payload);
    res.status(200).json({
      success: true,
      message: "Speciality created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to add speciality",
      data: error.message,
    });
  }
};
const getSpeciality = catchAsync(async (req, res) => {
  const result = await specialityService.getSpeciality();
  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Speciality fetched successfully",
    data: result,
  });
});
const deleteSpeciality = async (req: Request, res: Response) => {
  try {
    const result = await specialityService.deleteSpeciality(
      req.params.id as string,
    );
    res.status(200).json({
      success: true,
      message: "Deleted Speciality  successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Failed to delete speciality",
      data: error.message,
    });
  }
};
export const specialityController = {
  createSpeciality,
  getSpeciality,
  deleteSpeciality,
};
