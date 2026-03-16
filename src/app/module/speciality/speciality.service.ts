// D:\level-2 with go\mission-6\ph-healthcare\ph-healthcare-server\src\generated\prisma\client.ts
import { Speciality } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createSpeciality = async (payload: Speciality) => {
  const spe = await prisma.speciality.create({
    data: payload,
  });
  return spe;
};

const getSpeciality = async () => {
  const result = await prisma.speciality.findMany();
  return result;
};

const deleteSpeciality = async (specialityId: string) => {
  const result = await prisma.speciality.delete({
    where: { id: specialityId },
  });
  return result;
};
export const specialityService = {
  createSpeciality,
  getSpeciality,
  deleteSpeciality,
};
