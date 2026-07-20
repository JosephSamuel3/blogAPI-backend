import type { RequestHandler } from "express";
import type { ROLE } from "../../generated/prisma/client.js";

const requireRole = (...roles: ROLE[]): RequestHandler => {
    return (req, res, next) => {
        if (!req.user) {
            res.sendStatus(401);
            return;
        }
        if (!roles.includes(req.user.role)) {
            res.sendStatus(403);
            return;
        }
        next();
    };
};

export default requireRole;
