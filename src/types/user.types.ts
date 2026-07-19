import type { Prisma } from "../../generated/prisma/client.js";
import type { profileSelect } from "../utils/user.select.js";

export type UserProfile = Prisma.UserGetPayload<{ select: typeof profileSelect }>;

export type UpdateProfileInput = {
    email?: string;
    username?: string;
};

export type ChangePasswordInput = {
    currentPassword: string;
    newPassword: string;
};
