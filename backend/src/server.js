import "dotenv/config";
import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.error("JWT_SECRET must contain at least 32 characters.");
    process.exit(1);
}
try {
    await pool.query("SELECT 1");
    console.log("Connected to MariaDB");
} catch (error) {
    console.error("Could not connect to MariaDB:", error.message);
    process.exit(1);
}
app.listen(PORT, () => {
    console.log(`BrickStore API running at http://localhost:${PORT}`);
});
