import { db } from "../../prisma/db.js";

export async function checkDatabaseConnection() {
    await db.orm.public.User
        .where({ id: -1 })
        .first();

    console.log("Database connection established");
}