import { v4 as uuidv4 } from "uuid";
import { getDatabase } from "../database/db";
import { Application } from "../types";

export async function createApplication(jobId: string, candidateId: string, coverLetter?: string) {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();

    await db.run(
        `INSERT INTO applications (id, job_id, candidate_id, status, applied_date, cover_letter, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, jobId, candidateId, "applied", now, coverLetter || null, now]
    );

    return { id, job_id: jobId, candidate_id: candidateId, status: "applied", applied_date: now, cover_letter: coverLetter, rating: 0, updated_at: now };
}

export async function getApplicationById(id: string) {
    const db = getDatabase();
    return await db.get("SELECT * FROM applications WHERE id = ?", [id]);
}

export async function getApplicationsByJob(jobId: string) {
    const db = getDatabase();
    return await db.all("SELECT * FROM applications WHERE job_id = ? ORDER BY applied_date DESC", [jobId]);
}

export async function getApplicationsByCandidate(candidateId: string) {
    const db = getDatabase();
    return await db.all("SELECT * FROM applications WHERE candidate_id = ? ORDER BY applied_date DESC", [candidateId]);
}

export async function updateApplication(id: string, updates: Partial<Application>) {
    const db = getDatabase();
    const now = new Date().toISOString();
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
        if (key !== "id" && key !== "applied_date") {
            fields.push(`${key} = ?`);
            values.push(value);
        }
    });

    fields.push("updated_at = ?");
    values.push(now);
    values.push(id);

    const query = `UPDATE applications SET ${fields.join(", ")} WHERE id = ?`;
    await db.run(query, values);

    return getApplicationById(id);
}

export async function getApplicationStats(jobId: string) {
    const db = getDatabase();
    return await db.get(
        `SELECT 
      COUNT(*) as total,
      SUM(CASE WHEN status = 'applied' THEN 1 ELSE 0 END) as applied,
      SUM(CASE WHEN status = 'reviewed' THEN 1 ELSE 0 END) as reviewed,
      SUM(CASE WHEN status = 'shortlisted' THEN 1 ELSE 0 END) as shortlisted,
      SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected,
      SUM(CASE WHEN status = 'accepted' THEN 1 ELSE 0 END) as accepted
     FROM applications WHERE job_id = ?`,
        [jobId]
    );
}
