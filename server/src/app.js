
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/authRoutes.js";
import expenseRoutes from "./routes/expenseRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import budgetRoutes from "./routes/budgetRoutes.js";

import AppError from "./utils/AppError.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

// Security headers
app.use(helmet());

// CORS MUST come before all API routes
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

// Request parsing
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// HTTP request logging
app.use(morgan("dev"));

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "SpendWise API is running"
    });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/budgets", budgetRoutes);

// Not found handler
app.use((req, res, next) => {
    next(new AppError("API route not found", 404));
});

// Centralized error handler
app.use(errorMiddleware);

export default app;
