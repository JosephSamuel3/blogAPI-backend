import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";
import type { SignUpInput } from "../types/auth.types.js";
import { profileSelect } from "../utils/user.select.js";

const findUserByEmail = async (email: string) => {
    return prisma.user.findUnique({ where: { email } });
};

const createUser = async ({ email, username, password }: SignUpInput) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return prisma.user.create({
        data: { email, username, password: hashedPassword },
        select: profileSelect,
    });
};

export {
    findUserByEmail,
    createUser,
};
