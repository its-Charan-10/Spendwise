import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../models/User.js";
import AppError from "../utils/AppError.js";

const generateToken = (userId) => {
    return jwt.sign(
        { sub: userId.toString() },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

const safeUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email
});

// REGISTER
export const register = async (req, res) => {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new AppError("Email already registered", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });

    const token = generateToken(user._id);

    res.status(201).json({
        success: true,
        message: "Registration successful",
        data: {
            user: safeUser(user),
            token
        }
    });
};

// LOGIN
export const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        throw new AppError("Invalid email or password", 401);
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        throw new AppError("Invalid email or password", 401);
    }

    const token = generateToken(user._id);

    res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
            user: safeUser(user),
            token
        }
    });
};

// GET LOGGED-IN USER
export const getMe = async (req, res) => {
    res.status(200).json({
        success: true,
        data: {
            user: safeUser(req.user)
        }
    });
};