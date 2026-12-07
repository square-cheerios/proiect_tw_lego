import express from "express";
import cors from "cors";
import legoSetsRouter from "./routes/legoSets.js";
import categoriesRouter from "./routes/categories.js";

import authRouter from "./routes/auth.js";
import { requireAuth } from "./middleware/auth.js";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));
app.use(express.json());
app.get("/health", (req, res) => res.json({ status: "ok" }));
app.use("/auth", authRouter);
app.use("/legoSets", requireAuth, legoSetsRouter);
app.use("/categories", categoriesRouter);
app.use((req, res) => res.status(404).json({ error: "Route not found." }));
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({ error: "Category not found." });
    }
    if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ error: "This LEGO set number already exists." });
    }
    console.error(err);
    const status = err.status || 500;
    res.status(status).json({ error: status === 500 ? "Internal server error." : err.message });
});
export default app;
