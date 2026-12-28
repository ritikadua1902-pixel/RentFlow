import express from "express";
import cors from "cors";
import helmet from "helmet";

import { notFoundHandler } from "./middleware/not-found-middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";
import healthRoutes from "./modules/health/health.routes.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to RentFlow API",
        status: "Running"
    });
});

app.use("/api/health", healthRoutes);

// Handle unknown routes
app.use(notFoundHandler);

// Handle application errors
app.use(errorHandler);

export default app;