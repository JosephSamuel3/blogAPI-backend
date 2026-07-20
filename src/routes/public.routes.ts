import { Router } from "express";
import { getAllPost, getPost } from "../controllers/post.controller.js";
import { postSlugValidation } from "../validations/post.validate.js";
import validate from "../middlewares/validate.middleware.js";

const router = Router();

router.get("/", getAllPost);
router.get("/:slug", postSlugValidation, validate, getPost);

export default router;
