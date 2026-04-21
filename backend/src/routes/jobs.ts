import { Router, Request, Response } from "express";
import { authMiddleware, requireRole } from "../middleware/auth";
import * as JobModel from "../models/Job";
import { UserRole } from "../types";

const router = Router();

// Get all jobs (public)
router.get("/", async (req: Request, res: Response) => {
    try {
        const { status } = req.query;
        const jobs = await JobModel.getAllJobs(status as string);
        res.json({ success: true, data: jobs });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get job by ID (public)
router.get("/:id", async (req: Request, res: Response) => {
    try {
        const job = await JobModel.getJobById(req.params.id);
        if (!job) {
            return res.status(404).json({ success: false, error: "Job not found" });
        }
        res.json({ success: true, data: job });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Create job (recruiter/admin only)
router.post("/", authMiddleware, requireRole(UserRole.RECRUITER, UserRole.ADMIN), async (req: Request, res: Response) => {
    try {
        const { title, description, department, location, salary_min, salary_max, employment_type, posted_date, closing_date, status } = req.body;

        if (!title || !description || !department || !location || !salary_min || !salary_max || !employment_type || !posted_date || !closing_date) {
            return res.status(400).json({ success: false, error: "Missing required fields" });
        }

        const job = await JobModel.createJob({
            title,
            description,
            department,
            location,
            salary_min,
            salary_max,
            employment_type,
            posted_date,
            closing_date,
            status: status || "open",
            created_by: req.userId!,
        });

        res.status(201).json({ success: true, data: job });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Update job (recruiter/admin only)
router.put("/:id", authMiddleware, requireRole(UserRole.RECRUITER, UserRole.ADMIN), async (req: Request, res: Response) => {
    try {
        const job = await JobModel.updateJob(req.params.id, req.body);
        res.json({ success: true, data: job });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Delete job (recruiter/admin only)
router.delete("/:id", authMiddleware, requireRole(UserRole.RECRUITER, UserRole.ADMIN), async (req: Request, res: Response) => {
    try {
        await JobModel.deleteJob(req.params.id);
        res.json({ success: true, message: "Job deleted successfully" });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
