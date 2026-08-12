import { Router } from "express";
import { getComments, addComment } from "../controllers/comment.controller.js";
import { commentContentValidation } from "../validations/comment.validate.js";
import validate from "../middlewares/validate.middleware.js";
import { slugParamRule } from "../validations/post.validate.js";

const router = Router();

router.get("/:slug/comments", slugParamRule, validate, getComments);
router.post(
    "/:slug/comments",
    slugParamRule,
    commentContentValidation,
    validate,
    addComment,
);

export default router;
