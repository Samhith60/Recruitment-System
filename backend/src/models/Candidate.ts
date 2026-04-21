import { v4 as uuidv4 } from "uuid";
import { getDatabase } from "../database/db";
import { Candidate, Experience, Education } from "../types";

export async function createCandidate(candidateData: Omit<Candidate, "id" | "created_at" | "updated_at">) {
    const db = getDatabase();
    const id = uuidv4();
    const now = new Date().toISOString();

    await db.run(
        `INSERT INTO candidates (id, email, first_name, last_name, phone, location, summary, skills, resume_url, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            id,
            candidateData.email,
            candidateData.first_name,
            candidateData.last_name,
            candidateData.phone,
            candidateData.location,
            candidateData.summary || "",
            JSON.stringify(candidateData.skills),
            candidateData.resume_url || null,
            now,
            now,
        ]
    );

    return { id, ...candidateData, created_at: now, updated_at: now };
}

export async function getCandidateById(id: string) {
    const db = getDatabase();
    const candidate = await db.get("SELECT * FROM candidates WHERE id = ?", [id]);
    if (candidate) {
        candidate.skills = JSON.parse(candidate.skills || "[]");
        candidate.experience = await db.all("SELECT * FROM experience WHERE candidate_id = ?", [id]);
        candidate.education = await db.all("SELECT * FROM education WHERE candidate_id = ?", [id]);
    }
    return candidate;
}

export async function getCandidateByEmail(email: string) {
    const db = getDatabase();
    return await db.get("SELECT * FROM candidates WHERE email = ?", [email]);
}

export async function getAllCandidates() {
    const db = getDatabase();
    const candidates = await db.all("SELECT * FROM candidates ORDER BY created_at DESC");
    return candidates.map((c: any) => ({
        ...c,
        skills: JSON.parse(c.skills || "[]"),
    }));
}

export async function updateCandidate(id: string, updates: Partial<Candidate>) {
    const db = getDatabase();
    const now = new Date().toISOString();
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
        if (key !== "id" && key !== "created_at" && key !== "experience" && key !== "education") {
            if (key === "skills") {
                fields.push(`${key} = ?`);
                values.push(JSON.stringify(value));
            } else {
                fields.push(`${key} = ?`);
                values.push(value);
            }
        }
    });

    fields.push("updated_at = ?");
    values.push(now);
    values.push(id);

    const query = `UPDATE candidates SET ${fields.join(", ")} WHERE id = ?`;
    await db.run(query, values);

    return getCandidateById(id);
}

export async function addExperience(candidateId: string, exp: Omit<Experience, "id" | "candidate_id">) {
    const db = getDatabase();
    const id = uuidv4();

    await db.run(
        `INSERT INTO experience (id, candidate_id, company, position, description, start_date, end_date, current)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [id, candidateId, exp.company, exp.position, exp.description, exp.start_date, exp.end_date || null, exp.current ? 1 : 0]
    );

    return { id, candidate_id: candidateId, ...exp };
}

export async function addEducation(candidateId: string, edu: Omit<Education, "id" | "candidate_id">) {
    const db = getDatabase();
    const id = uuidv4();

    await db.run(
        `INSERT INTO education (id, candidate_id, institution, degree, field_of_study, graduation_date)
     VALUES (?, ?, ?, ?, ?, ?)`,
        [id, candidateId, edu.institution, edu.degree, edu.field_of_study, edu.graduation_date]
    );

    return { id, candidate_id: candidateId, ...edu };
}
