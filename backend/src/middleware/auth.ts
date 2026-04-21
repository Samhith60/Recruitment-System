import { Request, Response, NextFunction } from "express";
import { verifyToken } from "../utils/auth";

declare global {
    namespace Express {
        interface Request {
            userId?: string;
            userRole?: string;
        }
    }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ success: false, error: "No token provided" });
    }

    const decoded = verifyToken(token) as any;

    if (!decoded) {
        return res.status(401).json({ success: false, error: "Invalid token" });
    }

    req.userId = decoded.userId;
    req.userRole = decoded.role;

    next();
}

export function requireRole(...roles: string[]) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!roles.includes(req.userRole || "")) {
            return res.status(403).json({ success: false, error: "Insufficient permissions" });
        }
        next();
    };
}
