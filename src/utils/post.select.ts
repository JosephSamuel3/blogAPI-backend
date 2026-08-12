import type { Prisma } from "../../generated/prisma/client.js";
import { commentSelect } from "./comment.select.js";

export const publicListSelect = {
    id: true,
    title: true,
    slug: true,
    excerpt: true,
    createdAt: true,
    author: { select: { username: true } },
} as const satisfies Prisma.PostSelect;

export const publicDetailSelect = {
    id: true,
    title: true,
    slug: true,
    content: true,
    excerpt: true,
    createdAt: true,
    updatedAt: true,
    author: { select: { id: true, username: true } },
    comments: { select: commentSelect },
} as const satisfies Prisma.PostSelect;

export const adminSelect = {
    id: true,
    title: true,
    slug: true,
    content: true,
    excerpt: true,
    published: true,
    createdAt: true,
    updatedAt: true,
    author: { select: { id: true, username: true } },
} as const satisfies Prisma.PostSelect;
