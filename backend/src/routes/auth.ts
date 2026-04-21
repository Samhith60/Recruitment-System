import { Router, Request, Response } from "express";
import { registerUser, loginUser } from "../utils/auth";
import { UserRole } from "../types";

const router = Router();

// Register
router.post("/register", async (req: Request, res: Response) => {
    try {
        const { email, password, role, name } = req.body;

        if (!email || !password || !role || !name) {
            return res.status(400).json({ success: false, error: "Missing required fields" });
        }

        const validRoles = Object.values(UserRole);
        if (!validRoles.includes(role)) {
            return res.status(400).json({ success: false, error: "Invalid role" });
        }

        const user = await registerUser(email, password, role, name);
        const { password_hash, ...userWithoutPassword } = user;

        res.status(201).json({
            success: true,
            data: userWithoutPassword,
            message: "User registered successfully",
        });
    } catch (error: any) {
        if (error.message.includes("UNIQUE constraint failed")) {
            return res.status(409).json({ success: false, error: "Email already exists" });
        }
        res.status(500).json({ success: false, error: error.message });
    }
});

// Login
router.post("/login", async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, error: "Email and password required" });
        }

        const { token, user } = await loginUser(email, password);

        res.json({
            success: true,
            data: { token, user },
            message: "Login successful",
        });
    } catch (error: any) {
        res.status(401).json({ success: false, error: error.message });
    }
});

export default router;
