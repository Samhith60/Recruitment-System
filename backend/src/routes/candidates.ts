import { Router, Request, Response } from "express";
import { authMiddleware } from "../middleware/auth";
import * as CandidateModel from "../models/Candidate";

const router = Router();

// Get all candidates
router.get("/", authMiddleware, async (req: Request, res: Response) => {
    try {
        const candidates = await CandidateModel.getAllCandidates();
        res.json({ success: true, data: candidates });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get candidate by ID
router.get("/:id", authMiddleware, async (req: Request, res: Response) => {
    try {
        const candidate = await CandidateModel.getCandidateById(req.params.id);
        if (!candidate) {
            return res.status(404).json({ success: false, error: "Candidate not found" });
        }
        res.json({ success: true, data: candidate });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Create candidate
router.post("/", async (req: Request, res: Response) => {
    try {
        const { email, first_name, last_name, phone, location, summary, skills } = req.body;

        if (!email || !first_name || !last_name || !phone || !location) {
            return res.status(400).json({ success: false, error: "Missing required fields" });
        }

        const candidate = await CandidateModel.createCandidate({
            email,
            first_name,
            last_name,
            phone,
            location,
            summary: summary || "",
            skills: skills || [],
        });

        res.status(201).json({ success: true, data: candidate });
    } catch (error: any) {
        if (error.message.includes("UNIQUE constraint failed")) {
            return res.status(409).json({ success: false, error: "Email already exists" });
        }
        res.status(500).json({ success: false, error: error.message });
    }
});

// Update candidate
router.put("/:id", authMiddleware, async (req: Request, res: Response) => {
    try {
        const candidate = await CandidateModel.updateCandidate(req.params.id, req.body);
        res.json({ success: true, data: candidate });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add experience
router.post("/:id/experience", authMiddleware, async (req: Request, res: Response) => {
    try {
        const { company, position, description, start_date, end_date, current } = req.body;

        if (!company || !position || !description || !start_date) {
            return res.status(400).json({ success: false, error: "Missing required fields" });
        }

        const experience = await CandidateModel.addExperience(req.params.id, {
            company,
            position,
            description,
            start_date,
            end_date,
            current: current || false,
        });

        res.status(201).json({ success: true, data: experience });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add education
router.post("/:id/education", authMiddleware, async (req: Request, res: Response) => {
    try {
        const { institution, degree, field_of_study, graduation_date } = req.body;

        if (!institution || !degree || !field_of_study || !graduation_date) {
            return res.status(400).json({ success: false, error: "Missing required fields" });
        }

        const education = await CandidateModel.addEducation(req.params.id, {
            institution,
            degree,
            field_of_study,
            graduation_date,
        });

        res.status(201).json({ success: true, data: education });
    } catch (error: any) {
        res.status(500).json({ success: false, error: error.message });
    }
});

export default router;
