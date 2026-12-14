import "dotenv/config";
import app from "./app.js";
import { pool } from "./db.js";

const PORT = Number(process.env.PORT) || 3001;
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    console.error("JWT_SECRET must contain at least 32 characters.");
    process.exit(1);
}

async function waitForDatabase(attempts = 10, delayMs = 3000) {
    for (let i = 1; i <= attempts; i++) {
        try {
            await pool.query("SELECT 1");
            console.log("Connected to MariaDB");
            return;
        } catch (error) {
            console.error(`Database unavailable (${i}/${attempts}): ${error.message}`);
            if (i < attempts) await new Promise(resolve => setTimeout(resolve, delayMs));
        }
    }
    console.error("Could not connect to MariaDB.");
    process.exit(1);
}

await waitForDatabase();
app.listen(PORT, "0.0.0.0", () => {
    console.log(`BrickStore API running on port ${PORT}`);
});
