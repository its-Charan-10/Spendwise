
import express from "express";

import protect from "../middleware/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
    getDashboardSummary,
    getMonthlyTrends
} from "../controllers/dashboardController.js";

const router = express.Router();

router.use(protect);

router.get(
    "/summary",
    asyncHandler(getDashboardSummary)
);

router.get(
    "/monthly-trends",
    asyncHandler(getMonthlyTrends)
);

export default router;
