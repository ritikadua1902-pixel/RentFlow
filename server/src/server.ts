import app from "./app.js";
import { env } from "./config/env.js";
import { checkDatabaseConnection } from "./config/database.js";

async function startServer() {
    try {
        await checkDatabaseConnection();

        app.listen(env.PORT, () => {
            console.log(`RentFlow server running on port ${env.PORT}`);
            console.log(`Environment: ${env.NODE_ENV}`);
        });
    } catch (error) {
        console.error("Failed to start RentFlow server:", error);
        process.exit(1);
    }
}

startServer();