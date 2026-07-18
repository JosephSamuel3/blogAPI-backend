import { prisma } from "../lib/prisma.js";

const publicListSelect = {
    id: true,
    title: true,
    slug: true,
    excerpt: true,
    createdAt: true,
    author: { select: { username: true } },
} as const;

const publicDetailSelect = {
    id: true,
    title: true,
    slug: true,
    content: true,
    excerpt: true,
    createdAt: true,
    updatedAt: true,
    author: { select: { id: true, username: true } },
} as const;

const adminSelect = {
    id: true,
    title: true,
    slug: true,
    content: true,
    excerpt: true,
    published: true,
    createdAt: true,
    updatedAt: true,
    author: { select: { id: true, username: true } },
} as const;

type PaginationParams = {
    page: number;
    limit: number;
};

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

type CreatePostInput = {
    title: string;
    content: string;
    slug: string;
    excerpt?: string;
    published?: boolean;
};

const createNewPost = async (authorId: number, data: CreatePostInput) => {
    return prisma.post.create({
        data: { ...data, authorId },
        select: adminSelect,
    });
};

type UpdatePostInput = Partial<CreatePostInput>;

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
