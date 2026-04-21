import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getDatabase } from "../database/db";
import { User, UserRole } from "../types";

const JWT_SECRET = process.env.JWT_SECRET || "secret";
const JWT_EXPIRY = process.env.JWT_EXPIRY || "7d";

export async function registerUser(email: string, password: string, role: UserRole, name: string): Promise<User> {
    const db = getDatabase();
    const id = uuidv4();
    const hashedPassword = await bcrypt.hash(password, 10);
    const now = new Date().toISOString();

    await db.run(
        `INSERT INTO users (id, email, password_hash, role, name, created_at, updated_at) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, email, hashedPassword, role, name, now, now]
    );

    return {
        id,
        email,
        password_hash: hashedPassword,
        role,
        name,
        created_at: now,
        updated_at: now,
    };
}

export async function loginUser(email: string, password: string) {
    const db = getDatabase();

    const user = await db.get(`SELECT * FROM users WHERE email = ?`, [email]);

    if (!user) {
        throw new Error("User not found");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
        throw new Error("Invalid password");
    }

    const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET, {
        expiresIn: JWT_EXPIRY,
    });

    const { password_hash, ...userWithoutPassword } = user;

    return {
        token,
        user: userWithoutPassword,
    };
}

export async function getUserById(id: string): Promise<User | null> {
    const db = getDatabase();
    return await db.get(`SELECT * FROM users WHERE id = ?`, [id]);
}

export async function verifyToken(token: string) {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        return null;
    }
}
