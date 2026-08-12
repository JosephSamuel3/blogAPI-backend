import type { Prisma } from "../../generated/prisma/client.js";

export const commentSelect = {
    id: true,
    content: true,
    createdAt: true,
} as const satisfies Prisma.CommentSelect;
