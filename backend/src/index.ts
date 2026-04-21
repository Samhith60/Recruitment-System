import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initializeDatabase } from "./database/db";
import authRoutes from "./routes/auth";
import jobsRoutes from "./routes/jobs";
import candidatesRoutes from "./routes/candidates";
import applicationsRoutes from "./routes/applications";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
}));
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.json({ status: "Server is running" });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobsRoutes);
app.use("/api/candidates", candidatesRoutes);
app.use("/api/applications", applicationsRoutes);

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err);
    res.status(500).json({ success: false, error: "Internal server error" });
});

// Start server
async function start() {
    try {
        await initializeDatabase();
        console.log("✓ Database initialized");

        app.listen(PORT, () => {
            console.log(`✓ Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

start();
