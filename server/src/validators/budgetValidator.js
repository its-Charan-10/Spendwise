import { z } from "zod";

const categories = [
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Health",
    "Education",
    "Other"
];

const monthSchema = z.string()
    .regex(
        /^\d{4}-(0[1-9]|1[0-2])$/,
        "Month must use YYYY-MM format"
    );

const amountSchema = z.number()
    .finite()
    .positive("Amount must be greater than zero")
    .max(100000000)
    .refine(
        value => Math.abs(value * 100 - Math.round(value * 100)) < 1e-7,
        "Amount can have at most 2 decimal places"
    );

export const createBudgetSchema = z.object({
    category: z.enum(categories),
    amount: amountSchema,
    month: monthSchema.optional()
});

export const updateBudgetSchema = z.object({
    category: z.enum(categories).optional(),
    amount: amountSchema.optional(),
    month: monthSchema.optional()
}).refine(
    data => Object.keys(data).length > 0,
    "At least one field must be provided"
);

export const budgetQuerySchema = z.object({
    month: monthSchema.optional()
});

export const budgetIdSchema = z.object({
    id: z.string().regex(
        /^[a-fA-F0-9]{24}$/,
        "Invalid budget ID"
    )
});
