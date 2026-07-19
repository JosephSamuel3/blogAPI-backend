import type { RequestHandler } from "express";
import jwt from 'jsonwebtoken';
import "dotenv/config"
import type { AuthUser } from "../types/auth.types.js";

const authToken: RequestHandler = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.sendStatus(401);
    };

    const token = authHeader.split(" ")[1];
    if (!token) {
        return res.sendStatus(401);
    }

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!, (err, decoded) => {
        if (err || !decoded || typeof decoded === "string") {
            return res.sendStatus(403);
        }
        req.user = decoded as AuthUser;
        next();
    });
}

export default authToken;