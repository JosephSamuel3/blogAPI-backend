import { Router } from "express";
import {
    getAllPostAdmin,
    getPostAdmin,
    createPostAdmin,
    updatePostAdmin,
    patchPostAdmin,
    deletePostAdmin,
} from "../controllers/post.controller.js";
import { deleteComment } from "../controllers/comment.controller.js";
import {
    createPostValidation,
    updatePostValidation,
    patchPostValidation,
    postIdValidation,
} from "../validations/post.validate.js";
import validate from "../middlewares/validate.middleware.js";
import authToken from "../middlewares/auth.middleware.js";
import requireRole from "../middlewares/requireRole.middleware.js";
import { ROLE } from "../../generated/prisma/client.js";

const router = Router();

router.use(authToken, requireRole(ROLE.ADMIN));

router.get("/posts", getAllPostAdmin);
router.get("/posts/:id", postIdValidation, validate, getPostAdmin);
router.post("/posts", createPostValidation, validate, createPostAdmin);
router.put("/posts/:id", updatePostValidation, validate, updatePostAdmin);
router.patch("/posts/:id", patchPostValidation, validate, patchPostAdmin);
router.delete("/posts/:id", postIdValidation, validate, deletePostAdmin);
router.delete("/comments/:id", postIdValidation, validate, deleteComment);

export default router;
