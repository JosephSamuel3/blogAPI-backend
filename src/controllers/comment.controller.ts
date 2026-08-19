import type { RequestHandler } from "express";
import { getPublishedPostIdBySlug, getCommentsByPostId, createComment, updateComment, deleteCommentById } from "../services/comment.service.js";

const getComments: RequestHandler = async (req, res) => {
    const slug = req.params.slug;
    if (typeof slug !== "string") {
        res.status(400).json({ error: "Invalid slug" });
        return;
    }

    const post = await getPublishedPostIdBySlug(slug);
    if (!post) {
        res.status(404).json({ error: "Post not found" });
        return;
    }

    const comments = await getCommentsByPostId(post.id);
    res.json({ comments });
};

const addComment: RequestHandler = async (req, res) => {
    const slug = req.params.slug;
    if (typeof slug !== "string") {
        res.status(400).json({ error: "Invalid slug" });
        return;
    }

    const post = await getPublishedPostIdBySlug(slug);
    if (!post) {
        res.status(404).json({ error: "Post not found" });
        return;
    }

    const comment = await createComment(post.id, { content: req.body.content, authorId: req.user!.id });
    res.status(201).json(comment);
};

const editComment: RequestHandler = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        res.status(400).json({ error: "Invalid comment id" });
        return;
    }

    const comment = await updateComment(id, req.body.content, req.user!.id);
    res.json(comment);
}

const deleteComment: RequestHandler = async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        res.status(400).json({ error: "Invalid comment id" });
        return;
    }

    await deleteCommentById(id);
    res.status(204).send();
};

export { getComments, addComment, editComment, deleteComment };
