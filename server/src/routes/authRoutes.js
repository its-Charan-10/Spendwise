import express from "express";
import { rateLimit } from "express-rate-limit";

import {
    register,
    login,
    getMe
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";
import validate from "../middleware/validate.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
    registerSchema,
    loginSchema
} from "../validators/authValidator.js";

const router = express.Router();

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false
});

router.post(
    "/register",
    authLimiter,
    validate(registerSchema),
    asyncHandler(register)
);

router.post(
    "/login",
    authLimiter,
    validate(loginSchema),
    asyncHandler(login)
);

router.get(
    "/me",
    protect,
    asyncHandler(getMe)
);

export default router;