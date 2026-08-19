import { Router } from "express";
import { getComments, addComment, editComment } from "../controllers/comment.controller.js";
import { commentContentValidation } from "../validations/comment.validate.js";
import validate from "../middlewares/validate.middleware.js";
import { slugParamRule, postIdValidation } from "../validations/post.validate.js";
import authToken from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/:slug/comments", slugParamRule, validate, getComments);
router.post(
    "/:slug/comments",
    authToken,
    slugParamRule,
    commentContentValidation,
    validate,
    addComment,
);
router.patch(
    "/:slug/comments/:id",
    authToken,
    slugParamRule,
    postIdValidation,
    commentContentValidation,
    validate,
    editComment,
);

export default router;
