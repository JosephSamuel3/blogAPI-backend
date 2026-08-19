import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/prisma.js";
import { ROLE } from "../generated/prisma/client.js";

const { ADMIN_EMAIL, ADMIN_USERNAME, ADMIN_PASSWORD } = process.env;

if (!ADMIN_EMAIL || !ADMIN_USERNAME || !ADMIN_PASSWORD) {
    throw new Error(
        "ADMIN_EMAIL, ADMIN_USERNAME and ADMIN_PASSWORD must be set in .env to seed the admin account",
    );
}

const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

const admin = await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: { role: ROLE.ADMIN },
    create: {
        email: ADMIN_EMAIL,
        username: ADMIN_USERNAME,
        password: hashedPassword,
        role: ROLE.ADMIN,
    },
    select: { id: true, email: true, username: true, role: true },
});

console.log("Seeded admin account:", admin);

await prisma.$disconnect();
