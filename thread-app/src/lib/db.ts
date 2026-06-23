import { PrismaClient } from "../generated/prisma/client.js";
// import { env } from "prisma/config";
import "dotenv/config";
// export const prismaClient = new PrismaClient();
import { PrismaPg } from "@prisma/adapter-pg";
// Initialize the adapter according to your driver's requirements
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
// Pass the adapter instance to PrismaClient
export const prismaClient = new PrismaClient({ adapter });
