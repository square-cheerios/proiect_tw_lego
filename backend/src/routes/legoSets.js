import { Router } from "express";
import { pool } from "../db.js";
import { parseId, validateLegoSet } from "../validation.js";

const router = Router();
// Ownership is determined exclusively by the verified JWT.
const SELECT_LEGO = `
    SELECT l.id, l.category_id, l.name, l.setNumber, l.pieces, l.price,
           l.currency, l.\`condition\`, l.available, l.image, l.images,
           l.description, l.instructionsUrl, l.created_at,
           c.nume AS category, c.nume AS category_name
    FROM legoSets l
    LEFT JOIN categories c ON c.id = l.category_id
`;

function mapLego(row) {
    return {
        ...row,
        category: row.category ?? "",
        available: Boolean(row.available),
        price: row.price === null ? null : Number(row.price),
        images: typeof row.images === "string" ? JSON.parse(row.images) : row.images
    };
}
async function getLego(id, userId) {
    const [rows] = await pool.execute(`${SELECT_LEGO} WHERE l.id = ? AND l.user_id = ?`, [id, userId]);
    return rows.length ? mapLego(rows[0]) : null;
}
async function loadLego(req, res) {
    const id = parseId(req.params.id);
    if (id === null) {
        res.status(400).json({ error: "Invalid LEGO set ID." });
        return null;
    }
    const lego = await getLego(id, req.user.id);
    if (!lego) res.status(404).json({ error: "LEGO set not found." });
    return lego;
}

// Compatibility with the Stage 9 form: find the existing category by name.
async function resolveCategory(data) {
    if (!Object.hasOwn(data, "category")) return true;
    const name = data.category;
    delete data.category;
    if (!name) {
        data.category_id = null;
        return true;
    }
    const [rows] = await pool.execute("SELECT id FROM categories WHERE nume = ?", [name]);
    if (!rows.length) return false;
    data.category_id = rows[0].id;
    return true;
}

router.get("/", async (req, res) => {
    const [rows] = await pool.execute(`${SELECT_LEGO} WHERE l.user_id = ? ORDER BY l.id ASC`, [req.user.id]);
    res.json(rows.map(mapLego));
});
router.get("/:id", async (req, res) => {
    const lego = await loadLego(req, res);
    if (lego) res.json(lego);
});
router.post("/", async (req, res) => {
    const { errors, data } = validateLegoSet(req.body ?? {});
    if (errors.length) return res.status(400).json({ error: errors.join("; ") });
    if (!await resolveCategory(data)) return res.status(400).json({ error: "Category not found." });
    const [result] = await pool.execute(
        `INSERT INTO legoSets
        (user_id, category_id, name, setNumber, pieces, price, currency, \`condition\`, available, image, images, description, instructionsUrl)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [req.user.id, data.category_id ?? null, data.name, data.setNumber, data.pieces, data.price, data.currency, data.condition, data.available, data.image, JSON.stringify(data.images), data.description, data.instructionsUrl]
    );
    res.status(201).json(await getLego(result.insertId, req.user.id));
});

// Column names come only from this fixed server-side whitelist.
const PATCH_COLUMNS = {
    name: "name", setNumber: "setNumber", pieces: "pieces", price: "price",
    currency: "currency", condition: "`condition`", available: "available",
    category_id: "category_id", image: "image", images: "images",
    description: "description", instructionsUrl: "instructionsUrl"
};
router.patch("/:id", async (req, res) => {
    const lego = await loadLego(req, res);
    if (!lego) return;
    const { errors, data } = validateLegoSet(req.body ?? {}, { partial: true });
    if (errors.length) return res.status(400).json({ error: errors.join("; ") });
    if (!await resolveCategory(data)) return res.status(400).json({ error: "Category not found." });
    const keys = Object.keys(data).filter((key) => Object.hasOwn(PATCH_COLUMNS, key));
    if (!keys.length) return res.status(400).json({ error: "Nothing to update." });
    const assignments = keys.map((key) => `${PATCH_COLUMNS[key]} = ?`).join(", ");
    const values = keys.map((key) => key === "images" ? JSON.stringify(data[key]) : data[key]);
    await pool.execute(`UPDATE legoSets SET ${assignments} WHERE id = ? AND user_id = ?`, [...values, lego.id, req.user.id]);
    res.json(await getLego(lego.id, req.user.id));
});
router.delete("/:id", async (req, res) => {
    const lego = await loadLego(req, res);
    if (!lego) return;
    await pool.execute("DELETE FROM legoSets WHERE id = ? AND user_id = ?", [lego.id, req.user.id]);
    res.status(204).end();
});
export default router;
