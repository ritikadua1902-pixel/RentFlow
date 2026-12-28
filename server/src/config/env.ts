import dotenv from "dotenv";

dotenv.config();

const port = Number(process.env.PORT || 5000);

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing in environment variables");
}

if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error("PORT must be a valid port number");
}

export const env = {
    PORT: port,
    NODE_ENV: process.env.NODE_ENV || "development",
    DATABASE_URL: process.env.DATABASE_URL
};