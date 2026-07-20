import { prisma } from "../lib/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";
import type { PaginationParams, CreatePostInput, UpdatePostInput } from "../types/post.types.js";
import { publicListSelect, publicDetailSelect, adminSelect } from "../utils/post.select.js";
import { ConflictError, NotFoundError } from "../errors/AppError.js";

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
    try {
        return await prisma.post.create({
            data: { ...data, authorId },
            select: adminSelect,
        });
    } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
            throw new ConflictError("A post with that slug already exists");
        }
        throw err;
    }
};

const updatePost = async (id: number, data: UpdatePostInput) => {
    try {
        return await prisma.post.update({
            where: { id },
            data,
            select: adminSelect,
        });
    } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError) {
            if (err.code === "P2002") {
                throw new ConflictError("A post with that slug already exists");
            }
            if (err.code === "P2025") {
                throw new NotFoundError("Post not found");
            }
        }
        throw err;
    }
};

const deletePost = async (id: number) => {
    try {
        await prisma.post.delete({ where: { id } });
    } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
            throw new NotFoundError("Post not found");
        }
        throw err;
    }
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
