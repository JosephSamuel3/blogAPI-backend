import { prisma } from "../lib/prisma.js";
import { commentSelect } from "../utils/comment.select.js";
import type { CreateCommentInput } from "../types/comment.types.js";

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

const createComment = async (postId: number, data: CreateCommentInput) => {
    return prisma.comment.create({
        data: { ...data, postId },
        select: commentSelect,
    });
};

const deleteCommentById = async (id: number) => {
    await prisma.comment.delete({ where: { id } });
};

export { getPublishedPostIdBySlug, getCommentsByPostId, createComment, deleteCommentById };
