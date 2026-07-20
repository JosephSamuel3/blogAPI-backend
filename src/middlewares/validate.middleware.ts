import type { RequestHandler } from "express";
import { validationResult } from "express-validator";

const validate: RequestHandler = (req, res, next) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
        res.status(400).json({ errors: result.array() });
        return;
    }
    next();
};

export default validate;
