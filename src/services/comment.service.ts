import { prisma } from "../lib/prisma.js";
import { commentSelect } from "../utils/comment.select.js";
import type { CreateCommentInput } from "../types/comment.types.js";
import { ForbiddenError, NotFoundError } from "../errors/AppError.js";

const getPublishedPostIdBySlug = async (slug: string) => {
    return prisma.post.findFirst({
        where: { slug, published: true },
        select: { id: true },
    });
};

const getCommentsByPostId = async (postId: number) => {
    return prisma.comment.findMany({
        where: { postId },
        select: commentSelect,
        orderBy: { createdAt: "asc" },
    });
};

const getCommentById = async (commentId: number) => {
    const comment = await prisma.comment.findUnique({
        where: { id: commentId },
    });

    if (!comment) {
        throw new NotFoundError("Comment not found");
    }

    return comment;
};

const createComment = async (postId: number, data: CreateCommentInput) => {
    return prisma.comment.create({
        data: { ...data, postId },
        select: commentSelect,
    });
};

const updateComment = async (commentId: number, content: string, userId: number) => {
    const existingComment = await getCommentById(commentId);

    if (existingComment.authorId !== userId) {
        throw new ForbiddenError("You can only edit your own comments");
    }

    return prisma.comment.update({
        where: { id: commentId },
        data: { content },
        select: commentSelect,
    });
};

const deleteCommentById = async (id: number) => {
    await prisma.comment.delete({ where: { id } });
};

export { getPublishedPostIdBySlug, getCommentsByPostId, createComment, updateComment, deleteCommentById };
