import { body, param } from "express-validator";

const titleRule = (optional = false) => {
    const rule = body("title");
    if (optional) rule.optional();
    return rule
        .trim()
        .notEmpty().withMessage("Title is required")
        .isLength({ max: 200 }).withMessage("Title must be at most 200 characters");
};

const contentRule = (optional = false) => {
    const rule = body("content");
    if (optional) rule.optional();
    return rule
        .trim()
        .notEmpty().withMessage("Content is required");
};

const slugRule = (optional = false) => {
    const rule = body("slug");
    if (optional) rule.optional();
    return rule
        .trim()
        .notEmpty().withMessage("Slug is required")
        .isLength({ max: 200 }).withMessage("Slug must be at most 200 characters")
        .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
        .withMessage("Slug must be lowercase and use hyphens to separate words (e.g. my-post-title)");
};

const excerptRule = body("excerpt")
    .optional({ values: "null" })
    .trim()
    .isLength({ max: 500 }).withMessage("Excerpt must be at most 500 characters");

const publishedRule = body("published")
    .optional()
    .isBoolean().withMessage("Published must be a boolean")
    .toBoolean();

const idParamRule = param("id")
    .isInt({ min: 1 }).withMessage("Id must be a positive integer")
    .toInt();

export const slugParamRule = param("slug")
    .trim()
    .notEmpty().withMessage("Slug is required");

const createPostValidation = [
    titleRule(),
    contentRule(),
    slugRule(),
    excerptRule,
    publishedRule,
];

const updatePostValidation = [
    idParamRule,
    titleRule(),
    contentRule(),
    slugRule(),
    excerptRule,
    publishedRule,
];

const patchPostValidation = [
    idParamRule,
    titleRule(true),
    contentRule(true),
    slugRule(true),
    excerptRule,
    publishedRule,
    body().custom((_, { req }) => {
        const { title, content, slug, excerpt, published } = req.body;
        if ([title, content, slug, excerpt, published].every((v) => v === undefined)) {
            throw new Error("At least one field must be provided to update");
        }
        return true;
    }),
];

const postIdValidation = [idParamRule];

const postSlugValidation = [slugParamRule];

export {
    createPostValidation,
    updatePostValidation,
    patchPostValidation,
    postIdValidation,
    postSlugValidation,
};
