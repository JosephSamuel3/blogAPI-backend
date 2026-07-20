import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";
import { Prisma } from "../../generated/prisma/client.js";
import type { UpdateProfileInput } from "../types/user.types.js";
import { profileSelect } from "../utils/user.select.js";
import { ConflictError, UnauthorizedError } from "../errors/AppError.js";

const findProfile = async (userId: number) => {
    const profile = await prisma.user.findUnique({
        where: { id: userId },
        select: profileSelect,
    });
    return profile;
}

const updateProfile = async (userId: number, data: UpdateProfileInput) => {
    try {
        await prisma.user.update({
            where: { id: userId },
            data,
            select: profileSelect,
        });
    } catch (err) {
        if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
            throw new ConflictError("Email or username already exists");
        }
        throw err;
    }
}

const updatePassword = async (userId: number, currentPassword: string, newPassword: string) => {
    const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
        throw new UnauthorizedError("Current password is incorrect");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
        where: { id: userId },
        data: { password: hashedPassword },
    });
}

export {
    findProfile,
    updateProfile,
    updatePassword,
}