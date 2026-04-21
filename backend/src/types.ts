// Shared types across frontend and backend

// User roles
export enum UserRole {
    ADMIN = "admin",
    RECRUITER = "recruiter",
    CANDIDATE = "candidate"
}

// Job listing
export interface Job {
    id: string;
    title: string;
    description: string;
    department: string;
    location: string;
    salary_min: number;
    salary_max: number;
    employment_type: "full-time" | "part-time" | "contract";
    posted_date: string;
    closing_date: string;
    status: "open" | "closed" | "on-hold";
    created_by: string; // recruiter ID
    created_at: string;
    updated_at: string;
}

// Candidate profile
export interface Candidate {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    phone: string;
    location: string;
    summary: string;
    skills: string[];
    experience: Experience[];
    education: Education[];
    resume_url?: string;
    created_at: string;
    updated_at: string;
}

// Experience
export interface Experience {
    id: string;
    candidate_id: string;
    company: string;
    position: string;
    description: string;
    start_date: string;
    end_date?: string;
    current: boolean;
}

// Education
export interface Education {
    id: string;
    candidate_id: string;
    institution: string;
    degree: string;
    field_of_study: string;
    graduation_date: string;
}

// Job Application
export interface Application {
    id: string;
    job_id: string;
    candidate_id: string;
    status: "applied" | "reviewed" | "shortlisted" | "rejected" | "accepted";
    applied_date: string;
    cover_letter?: string;
    rating: number; // 1-5
    notes?: string;
    updated_at: string;
}

// User (for authentication)
export interface User {
    id: string;
    email: string;
    password_hash: string;
    role: UserRole;
    name: string;
    created_at: string;
    updated_at: string;
}

// API Response types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

// Login request/response
export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    user: {
        id: string;
        email: string;
        role: UserRole;
        name: string;
    };
}

// Register request
export interface RegisterRequest {
    email: string;
    password: string;
    name: string;
    role: UserRole;
}
