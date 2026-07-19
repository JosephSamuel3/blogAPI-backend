import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import "dotenv/config"
import { Prisma } from "../../generated/prisma/client.js";
import { findUserByEmail, createUser } from "../services/auth.service.js";
import type { AuthUser, LoginInput, SignUpInput } from "../types/auth.types.js";

const ACCESS_TOKEN_TTL = "15m";

const signAccessToken = (user: AuthUser) => {
    return jwt.sign(user, process.env.ACCESS_TOKEN_SECRET!, { expiresIn: ACCESS_TOKEN_TTL });
};

const login: RequestHandler = async (req, res) => {
    const { email, password } = req.body as Partial<LoginInput>;
    if (!email || !password) {
        res.status(400).json({ error: "email and password are required" });
        return;
    }

    const user = await findUserByEmail(email);
    if (!user) {
        res.status(401).json({ error: "Invalid email or password" });
        return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        res.status(401).json({ error: "Invalid email or password" });
        return;
    }

    const accessToken = signAccessToken({ id: user.id, role: user.role });
    res.json({ accessToken });
}

const signUp: RequestHandler = async (req, res) => {
    const { email, username, password } = req.body as Partial<SignUpInput>;
    if (!email || !username || !password) {
        res.status(400).json({ error: "email, username and password are required" });
        return;
    }

    try {
        const user = await createUser({ email, username, password });
        const accessToken = signAccessToken({ id: user.id, role: user.role });
        res.status(201).json({ user, accessToken });
    } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
            res.status(409).json({ error: "Email or username already exists" });
            return;
        }
        throw err;
    }
}

const logout: RequestHandler = async (_req, res) => {
    res.status(204).send();
}

export {
    login,
    signUp,
    logout,
}

