import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";

const registerPatient = async (payload: {
  name: string;
  email: string;
  password: string;
}) => {
  const { name, email, password } = payload;
  const data = await auth.api.signUpEmail({
    body: {
      name,
      email,
      password,
      //   needChangePassword
    },
  });
  if (!data.user) {
    throw new Error("failed to create user");
  }

  return data;
};

const loginUser = async (payload: { email: string; password: string }) => {
  const { email, password } = payload;

  const data = await auth.api.signInEmail({
    body: { email, password },
  });
  if (data.user.isDeleted) {
    throw new Error("User is deleted");
  }
  return data.user;
};
export const authService = { registerPatient, loginUser };
