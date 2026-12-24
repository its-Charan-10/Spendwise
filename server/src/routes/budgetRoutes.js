
import express from "express";

import protect from "../middleware/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
    getBudgets,
    createBudget,
    updateBudget,
    deleteBudget
} from "../controllers/budgetController.js";

const router = express.Router();

router.use(protect);

router.route("/")
    .get(asyncHandler(getBudgets))
    .post(asyncHandler(createBudget));

router.route("/:id")
    .patch(asyncHandler(updateBudget))
    .delete(asyncHandler(deleteBudget));

export default router;
