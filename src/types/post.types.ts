import type { Prisma } from "../../generated/prisma/client.js";
import type { publicListSelect, publicDetailSelect, adminSelect } from "../utils/post.select.js";

export type PaginationParams = {
    page: number;
    limit: number;
};

export type PaginationMeta = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

export type PaginatedResult<T> = {
    posts: T[];
    total: number;
};

export type CreatePostInput = {
    title: string;
    content: string;
    slug: string;
    excerpt?: string;
    published?: boolean;
};

export type UpdatePostInput = Partial<CreatePostInput>;

export type PostListItem = Prisma.PostGetPayload<{ select: typeof publicListSelect }>;

export type PostDetail = Prisma.PostGetPayload<{ select: typeof publicDetailSelect }>;

export type PostAdmin = Prisma.PostGetPayload<{ select: typeof adminSelect }>;
