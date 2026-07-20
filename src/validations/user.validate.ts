import { body } from "express-validator";

const emailRule = body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Must be a valid email address")
    .normalizeEmail();

const usernameRule = body("username")
    .trim()
    .notEmpty().withMessage("Username is required")
    .isLength({ min: 3, max: 30 }).withMessage("Username must be between 3 and 30 characters")
    .matches(/^[a-zA-Z0-9_]+$/).withMessage("Username can only contain letters, numbers, and underscores");

const passwordRule = body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters long");

const signUpValidation = [
    emailRule,
    usernameRule,
    passwordRule,
];

const loginValidation = [
    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Must be a valid email address")
        .normalizeEmail(),
    body("password")
        .notEmpty().withMessage("Password is required"),
];

const updateProfileValidation = [
    body("email")
        .optional()
        .trim()
        .notEmpty().withMessage("Email cannot be empty")
        .isEmail().withMessage("Must be a valid email address")
        .normalizeEmail(),
    body("username")
        .optional()
        .trim()
        .notEmpty().withMessage("Username cannot be empty")
        .isLength({ min: 3, max: 30 }).withMessage("Username must be between 3 and 30 characters")
        .matches(/^[a-zA-Z0-9_]+$/).withMessage("Username can only contain letters, numbers, and underscores"),
    body().custom((_, { req }) => {
        if (req.body.email === undefined && req.body.username === undefined) {
            throw new Error("At least one of email or username must be provided");
        }
        return true;
    }),
];

const changePasswordValidation = [
    body("currentPassword")
        .notEmpty().withMessage("Current password is required"),
    body("newPassword")
        .notEmpty().withMessage("New password is required")
        .isLength({ min: 8 }).withMessage("New password must be at least 8 characters long")
        .custom((value, { req }) => value !== req.body.currentPassword)
        .withMessage("New password must be different from the current password"),
];

export {
    signUpValidation,
    loginValidation,
    updateProfileValidation,
    changePasswordValidation,
};
