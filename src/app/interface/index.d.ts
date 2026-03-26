import { Role } from "../../generated/prisma/enums";

declare global {
  namespace Express {
    interface request {
      user: {
        userId: string;
        role: Role;
        email: string;
      };
    }
  }
}
