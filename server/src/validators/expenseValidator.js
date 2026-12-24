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

const paymentMethods = [
    "Cash",
    "UPI",
    "Card",
    "Net Banking",
    "Other"
];

const amountSchema = z.number()
    .finite()
    .positive("Amount must be greater than zero")
    .max(100000000)
    .refine(
        value => Math.abs(value * 100 - Math.round(value * 100)) < 1e-7,
        "Amount can have at most 2 decimal places"
    );

export const createExpenseSchema = z.object({
    title: z.string()
        .trim()
        .min(1, "Expense title is required")
        .max(100),

    amount: amountSchema,

    category: z.enum(categories),

    date: z.coerce.date().optional(),

    paymentMethod: z.enum(paymentMethods).default("Other"),

    notes: z.string()
        .trim()
        .max(500)
        .optional()
        .default("")
});

export const updateExpenseSchema = z.object({
    title: z.string().trim().min(1).max(100).optional(),

    amount: amountSchema.optional(),

    category: z.enum(categories).optional(),

    date: z.coerce.date().optional(),

    paymentMethod: z.enum(paymentMethods).optional(),

    notes: z.string().trim().max(500).optional()
}).refine(
    data => Object.keys(data).length > 0,
    "At least one field must be provided"
);

export const expenseQuerySchema = z.object({
    category: z.enum(categories).optional(),

    search: z.string().trim().max(100).optional(),

    startDate: z.coerce.date().optional(),

    endDate: z.coerce.date().optional(),

    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(100).default(10)
}).refine(
    data => !data.startDate ||
        !data.endDate ||
        data.startDate <= data.endDate,
    "Start date cannot be later than end date"
);

export const expenseIdSchema = z.object({
    id: z.string().regex(
        /^[a-fA-F0-9]{24}$/,
        "Invalid expense ID"
    )
});