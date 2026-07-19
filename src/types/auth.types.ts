import type { ROLE } from "../../generated/prisma/client.js";

export type AuthUser = {
    id: number;
    role: ROLE;
};

export type JwtPayload = AuthUser;

export type LoginInput = {
    email: string;
    password: string;
};

export type SignUpInput = {
    email: string;
    username: string;
    password: string;
};
