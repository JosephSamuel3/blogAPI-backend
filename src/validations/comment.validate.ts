import { body } from "express-validator";

const commentContentValidation = [
    body("content")
        .trim()
        .notEmpty().withMessage("Content is required")
        .isLength({ max: 1000 }).withMessage("Content must be at most 1000 characters"),
];

export { commentContentValidation };
