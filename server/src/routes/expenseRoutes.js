import express from "express";

import protect from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
    createExpense,
    getExpenses,
    getExpenseById,
    updateExpense,
    deleteExpense
} from "../controllers/expenseController.js";

import {
    createExpenseSchema,
    updateExpenseSchema,
    expenseQuerySchema,
    expenseIdSchema
} from "../validators/expenseValidator.js";

const router = express.Router();

// All expense routes require authentication
router.use(protect);

// GET all expenses
router.get(
    "/",
    validate(expenseQuerySchema, "query"),
    asyncHandler(getExpenses)
);

// CREATE expense
router.post(
    "/",
    validate(createExpenseSchema),
    asyncHandler(createExpense)
);

// GET one expense
router.get(
    "/:id",
    validate(expenseIdSchema, "params"),
    asyncHandler(getExpenseById)
);

// UPDATE expense
router.patch(
    "/:id",
    validate(expenseIdSchema, "params"),
    validate(updateExpenseSchema),
    asyncHandler(updateExpense)
);

// DELETE expense
router.delete(
    "/:id",
    validate(expenseIdSchema, "params"),
    asyncHandler(deleteExpense)
);

export default router;