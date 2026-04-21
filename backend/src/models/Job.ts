import { v4 as uuidv4 } from "uuid";
import { getDatabase } from "../database/db";
import { Job } from "../types";

export async function createJob(jobData: Omit<Job, "id" | "created_at" | "updated_at">) {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();

    await db.run(
        `INSERT INTO jobs (id, title, description, department, location, salary_min, salary_max, employment_type, posted_date, closing_date, status, created_by, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            id,
            jobData.title,
            jobData.description,
            jobData.department,
            jobData.location,
            jobData.salary_min,
            jobData.salary_max,
            jobData.employment_type,
            jobData.posted_date,
            jobData.closing_date,
            jobData.status,
            jobData.created_by,
            now,
            now,
        ]
    );

    return { id, ...jobData, created_at: now, updated_at: now };
}

export async function getAllJobs(status?: string) {
    const db = getDatabase();
    let query = "SELECT * FROM jobs";
    const params: any[] = [];

    if (status) {
        query += " WHERE status = ?";
        params.push(status);
    }

    query += " ORDER BY posted_date DESC";
    return await db.all(query, params);
}

export async function getJobById(id: string) {
    const db = getDatabase();
    return await db.get("SELECT * FROM jobs WHERE id = ?", [id]);
}

export async function updateJob(id: string, updates: Partial<Job>) {
    const db = getDatabase();
    const now = new Date().toISOString();
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
        if (key !== "id" && key !== "created_at" && key !== "created_by") {
            fields.push(`${key} = ?`);
            values.push(value);
        }
    });

    fields.push("updated_at = ?");
    values.push(now);
    values.push(id);

    const query = `UPDATE jobs SET ${fields.join(", ")} WHERE id = ?`;
    await db.run(query, values);

    return getJobById(id);
}

export async function deleteJob(id: string) {
    const db = getDatabase();
    await db.run("DELETE FROM jobs WHERE id = ?", [id]);
}
