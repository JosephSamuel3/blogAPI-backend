import type { Prisma } from "../../generated/prisma/client.js";

export const profileSelect = {
    id: true,
    email: true,
    username: true,
    role: true,
    createdAt: true,
    updatedAt: true,
} as const satisfies Prisma.UserSelect;
