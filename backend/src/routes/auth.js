import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";
const router = Router();
const publicUser = ({ id, nume, email }) => ({ id, nume, email });
function session(user) {
    return { token: jwt.sign({ sub: user.id, email: user.email }, process.env.JWT_SECRET, { algorithm: "HS256", expiresIn: process.env.JWT_EXPIRES_IN || "2h" }), user: publicUser(user) };
}
router.post("/register", async (req, res) => {
    const { nume, email, parola } = req.body ?? {};
    if (typeof nume !== "string" || !nume.trim() || nume.trim().length > 100) return res.status(400).json({ error: "Name is required (maximum 100 characters)." });
    if (typeof email !== "string" || email.trim().length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return res.status(400).json({ error: "Invalid email." });
    if (typeof parola !== "string" || parola.length < 8 || Buffer.byteLength(parola, "utf8") > 72) return res.status(400).json({ error: "Password must have at least 8 characters and at most 72 UTF-8 bytes." });
    const name = nume.trim(), address = email.trim().toLowerCase();
    const hash = await bcrypt.hash(parola, 10);
    try {
        const [result] = await pool.execute("INSERT INTO users (nume, email, parola_hash) VALUES (?, ?, ?)", [name, address, hash]);
        res.status(201).json(session({ id: result.insertId, nume: name, email: address }));
    } catch (err) {
        if (err.code === "ER_DUP_ENTRY") return res.status(409).json({ error: "An account with this email already exists." });
        throw err;
    }
});
router.post("/login", async (req, res) => {
    const { email, parola } = req.body ?? {};
    const invalid = () => res.status(401).json({ error: "Incorrect email or password." });
    if (typeof email !== "string" || typeof parola !== "string" || Buffer.byteLength(parola, "utf8") > 72) return invalid();
    const [rows] = await pool.execute("SELECT id, nume, email, parola_hash FROM users WHERE email = ?", [email.trim().toLowerCase()]);
    const user = rows[0];
    if (!user || !await bcrypt.compare(parola, user.parola_hash)) return invalid();
    res.json(session(user));
});
router.get("/me", requireAuth, async (req, res) => {
    const [rows] = await pool.execute("SELECT id, nume, email FROM users WHERE id = ?", [req.user.id]);
    if (!rows.length) return res.status(401).json({ error: "User no longer exists." });
    res.json(publicUser(rows[0]));
});
export default router;
