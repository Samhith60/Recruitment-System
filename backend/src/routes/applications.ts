import { Router, Request, Response } from "express";
import { authMiddleware } from "../middleware/auth";
import * as ApplicationModel from "../models/Application";

const router = Router();

// Get applications for a job
router.get("/job/:jobId", authMiddleware, async (req: Request, res: Response) => {
    try {
        const applications = await ApplicationModel.getApplicationsByJob(req.params.jobId);
        res.json({ success: true, data: applications });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get applications for a candidate
router.get("/candidate/:candidateId", authMiddleware, async (req: Request, res: Response) => {
    try {
        const applications = await ApplicationModel.getApplicationsByCandidate(req.params.candidateId);
        res.json({ success: true, data: applications });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get single application
router.get("/:id", authMiddleware, async (req: Request, res: Response) => {
    try {
        const application = await ApplicationModel.getApplicationById(req.params.id);
        if (!application) {
            return res.status(404).json({ success: false, error: "Application not found" });
        }
        res.json({ success: true, data: application });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Create application
router.post("/", async (req: Request, res: Response) => {
    try {
        const { jobId, candidateId, coverLetter } = req.body;

        if (!jobId || !candidateId) {
            return res.status(400).json({ success: false, error: "jobId and candidateId required" });
        }

        const application = await ApplicationModel.createApplication(jobId, candidateId, coverLetter);
        res.status(201).json({ success: true, data: application });
    } catch (error: any) {
        if (error.message.includes("UNIQUE constraint failed")) {
            return res.status(409).json({ success: false, error: "Candidate already applied to this job" });
        }
        res.status(500).json({ success: false, error: error.message });
    }
});

// Update application
router.put("/:id", authMiddleware, async (req: Request, res: Response) => {
    try {
        const application = await ApplicationModel.updateApplication(req.params.id, req.body);
        res.json({ success: true, data: application });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get application stats for a job
router.get("/stats/:jobId", authMiddleware, async (req: Request, res: Response) => {
    try {
        const stats = await ApplicationModel.getApplicationStats(req.params.jobId);
        res.json({ success: true, data: stats });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
