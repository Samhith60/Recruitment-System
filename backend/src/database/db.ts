import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";

let db: any = null;

export async function initializeDatabase() {
    if (db) return db;

    const dbPath = process.env.DATABASE_PATH || "./recruitment.db";

    db = await open({
        filename: dbPath,
        driver: sqlite3.Database,
    });

    await db.exec("PRAGMA foreign_keys = ON");

    // Create tables
    await createTables();

    return db;
}

async function createTables() {
    if (!db) throw new Error("Database not initialized");

    // Users table
    await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('admin', 'recruiter', 'candidate')),
      name TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `);

    // Jobs table
    await db.exec(`
    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      department TEXT NOT NULL,
      location TEXT NOT NULL,
      salary_min REAL NOT NULL,
      salary_max REAL NOT NULL,
      employment_type TEXT NOT NULL CHECK(employment_type IN ('full-time', 'part-time', 'contract')),
      posted_date TEXT NOT NULL,
      closing_date TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('open', 'closed', 'on-hold')),
      created_by TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (created_by) REFERENCES users(id)
    )
  `);

    // Candidates table
    await db.exec(`
    CREATE TABLE IF NOT EXISTS candidates (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      location TEXT NOT NULL,
      summary TEXT,
      skills TEXT NOT NULL,
      resume_url TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      UNIQUE(email)
    )
  `);

    // Experience table
    await db.exec(`
    CREATE TABLE IF NOT EXISTS experience (
      id TEXT PRIMARY KEY,
      candidate_id TEXT NOT NULL,
      company TEXT NOT NULL,
      position TEXT NOT NULL,
      description TEXT NOT NULL,
      start_date TEXT NOT NULL,
      end_date TEXT,
      current INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (candidate_id) REFERENCES candidates(id)
    )
  `);

    // Education table
    await db.exec(`
    CREATE TABLE IF NOT EXISTS education (
      id TEXT PRIMARY KEY,
      candidate_id TEXT NOT NULL,
      institution TEXT NOT NULL,
      degree TEXT NOT NULL,
      field_of_study TEXT NOT NULL,
      graduation_date TEXT NOT NULL,
      FOREIGN KEY (candidate_id) REFERENCES candidates(id)
    )
  `);

    // Applications table
    await db.exec(`
    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      job_id TEXT NOT NULL,
      candidate_id TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('applied', 'reviewed', 'shortlisted', 'rejected', 'accepted')),
      applied_date TEXT NOT NULL,
      cover_letter TEXT,
      rating INTEGER DEFAULT 0,
      notes TEXT,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (job_id) REFERENCES jobs(id),
      FOREIGN KEY (candidate_id) REFERENCES candidates(id),
      UNIQUE(job_id, candidate_id)
    )
  `);

    console.log("✓ Database tables created successfully");
}

export function getDatabase() {
    if (!db) throw new Error("Database not initialized. Call initializeDatabase first.");
    return db;
}
