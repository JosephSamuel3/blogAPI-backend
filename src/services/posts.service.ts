import { prisma } from "../lib/prisma.js";
import type { PaginationParams, CreatePostInput, UpdatePostInput } from "../types/post.types.js";
import { publicListSelect, publicDetailSelect, adminSelect } from "../utils/post.select.js";

const getPublishedPosts = async ({ page, limit }: PaginationParams) => {
    const where = { published: true };
    const [posts, total] = await Promise.all([
        prisma.post.findMany({
            where,
            select: publicListSelect,
            orderBy: { createdAt: "desc" },
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.post.count({ where }),
    ]);

    return { posts, total };
};

const getPublishedPostBySlug = async (slug: string) => {
    return prisma.post.findFirst({
        where: { slug, published: true },
        select: publicDetailSelect,
    });
};

const getAllPostsAdmin = async ({ page, limit }: PaginationParams) => {
    const [posts, total] = await Promise.all([
        prisma.post.findMany({
            select: adminSelect,
            orderBy: { createdAt: "desc" },
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.post.count(),
    ]);

    return { posts, total };
};

const getPostById = async (id: number) => {
    return prisma.post.findUnique({
        where: { id },
        select: adminSelect,
    });
};

const createNewPost = async (authorId: number, data: CreatePostInput) => {
    return prisma.post.create({
        data: { ...data, authorId },
        select: adminSelect,
    });
};

const updatePost = async (id: number, data: UpdatePostInput) => {
    return prisma.post.update({
        where: { id },
        data,
        select: adminSelect,
    });
};

const deletePost = async (id: number) => {
    await prisma.post.delete({ where: { id } });
};

export {
    getPublishedPosts,
    getPublishedPostBySlug,
    getAllPostsAdmin,
    getPostById,
    createNewPost,
    updatePost,
    deletePost,
};
