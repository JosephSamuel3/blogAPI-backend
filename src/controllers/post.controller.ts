import type { Request, RequestHandler } from "express";
import {
    getPublishedPosts,
    getPublishedPostBySlug,
    getAllPostsAdmin,
    getPostById,
    createNewPost,
    updatePost,
    deletePost
} from "../services/posts.service.js"

const MAX_LIMIT = 50;

const parsePagination = (req: Request) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(MAX_LIMIT, Math.max(1, Number(req.query.limit) || 10));
    return { page, limit };
};

const getAllPost: RequestHandler = async (req, res) => {
    const { page, limit } = parsePagination(req);
    const { posts, total } = await getPublishedPosts({ page, limit });
    res.json({ posts, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
}

const getPost: RequestHandler = async (req, res) => {
    const slug = req.params.slug;
    if (typeof slug !== "string") {
        res.status(400).json({ error: "Invalid slug" });
        return;
    }

    const post = await getPublishedPostBySlug(slug);
    if (!post) {
        res.status(404).json({ error: "Post not found" });
        return;
    }
    res.json(post);
}

const getAllPostAdmin: RequestHandler = async (req, res) => {
    const { page, limit } = parsePagination(req);
    const { posts, total } = await getAllPostsAdmin({ page, limit });
    res.json({ posts, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } });
}

const getPostAdmin: RequestHandler = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        res.status(400).json({ error: "Invalid post id" });
        return;
    }

    const post = await getPostById(id);
    if (!post) {
        res.status(404).json({ error: "Post not found" });
        return;
    }
    res.json(post);
}

const createPostAdmin: RequestHandler = async (req, res) => {
    const { title, content, slug, excerpt, published } = req.body;
    if (!title || !content || !slug) {
        res.status(400).json({ error: "title, content and slug are required" });
        return;
    }

    const post = await createNewPost(req.user!.id, { title, content, slug, excerpt, published });
    res.status(201).json(post);
}

const updatePostAdmin: RequestHandler = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        res.status(400).json({ error: "Invalid post id" });
        return;
    }

    const { title, content, slug, excerpt, published } = req.body;
    if (!title || !content || !slug) {
        res.status(400).json({ error: "title, content and slug are required" });
        return;
    }

    const post = await updatePost(id, {
        title,
        content,
        slug,
        excerpt: excerpt ?? null,
        published: published ?? false,
    });
    res.json(post);
}

const patchPostAdmin: RequestHandler = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        res.status(400).json({ error: "Invalid post id" });
        return;
    }

    const { title, content, slug, excerpt, published } = req.body;
    const data = {
        ...(title !== undefined && { title }),
        ...(content !== undefined && { content }),
        ...(slug !== undefined && { slug }),
        ...(excerpt !== undefined && { excerpt }),
        ...(published !== undefined && { published }),
    };

    if (Object.keys(data).length === 0) {
        res.status(400).json({ error: "No fields provided to update" });
        return;
    }

    const post = await updatePost(id, data);
    res.json(post);
}

const deletePostAdmin: RequestHandler = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
        res.status(400).json({ error: "Invalid post id" });
        return;
    }

    await deletePost(id);
    res.status(204).send();
}

export {
    getAllPost,
    getPost,
    getAllPostAdmin,
    getPostAdmin,
    createPostAdmin,
    updatePostAdmin,
    patchPostAdmin,
    deletePostAdmin
}
