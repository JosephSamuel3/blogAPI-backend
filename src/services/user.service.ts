import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma.js";
import type { UpdateProfileInput } from "../types/user.types.js";
import { profileSelect } from "../utils/user.select.js";

const findProfile = async (userId: number) => {
    const profile = await prisma.user.findUnique({
        where: { id: userId },
        select: profileSelect,
    });
    return profile;
}

const updateProfile = async (userId: number, data: UpdateProfileInput) => {
    await prisma.user.update({
        where: { id: userId },
        data,
        select: profileSelect,
    });
}

const updatePassword = async (userId: number, currentPassword: string, newPassword: string) => {
    const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } });

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
        throw new Error("Current password is incorrect");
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