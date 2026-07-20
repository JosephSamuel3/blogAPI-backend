import type { ErrorRequestHandler } from "express";
import { Prisma } from "../../generated/prisma/client.js";
import { AppError } from "./AppError.js";

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof AppError) {
        res.status(err.statusCode).json({ error: err.message });
        return;
    }

    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2002") {
            res.status(409).json({ error: "Resource already exists" });
            return;
        }
        if (err.code === "P2025") {
            res.status(404).json({ error: "Resource not found" });
            return;
        }
    }

    console.error(err);
    res.status(500).json({ error: "Internal server error" });
};

export default errorHandler;
