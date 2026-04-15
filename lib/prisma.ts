import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaMariaDb({
    host: process.env.MARIADB_HOST || "localhost",
    port: parseInt(process.env.MARIADB_PORT || "3306"),
    user: process.env.MARIADB_USER || "root",
    password: process.env.MARIADB_PASSWORD || "admin1234",
    database: process.env.MARIADB_DATABASE || "prisma_appbdd"
})

const prisma = new PrismaClient({adapter});

export { prisma };