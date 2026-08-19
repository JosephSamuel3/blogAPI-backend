import type { Prisma } from "../../generated/prisma/client.js";
import type { commentSelect } from "../utils/comment.select.js";

export type CreateCommentInput = {
    content: string;
    authorId: number;
};

export type CommentItem = Prisma.CommentGetPayload<{ select: typeof commentSelect }>;
