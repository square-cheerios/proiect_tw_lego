import jwt from "jsonwebtoken";
export function requireAuth(req, res, next) {
    const [type, token, extra] = (req.headers.authorization || "").split(" ");
    if (type !== "Bearer" || !token || extra) return res.status(401).json({ error: "Authentication required." });
    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
        if (!Number.isSafeInteger(payload.sub) || payload.sub <= 0) throw new Error("Invalid subject");
        req.user = { id: payload.sub, email: payload.email };
    } catch {
        return res.status(401).json({ error: "Invalid or expired token." });
    }
    next();
}
