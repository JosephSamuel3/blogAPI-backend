import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";
import type { SignUpInput } from "../types/auth.types.js";
import { profileSelect } from "../utils/user.select.js";
import { ConflictError } from "../errors/AppError.js";

const findUserByEmail = async (email: string) => {
    return prisma.user.findUnique({ where: { email } });
};

const createUser = async ({ email, username, password }: SignUpInput) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
        return await prisma.user.create({
            data: { email, username, password: hashedPassword },
            select: profileSelect,
        });
    } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
            throw new ConflictError("Email or username already exists");
        }
        throw err;
    }
};

export {
    findUserByEmail,
    createUser,
};
