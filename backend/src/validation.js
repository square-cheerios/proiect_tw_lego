export const CONDITIONS = ["new", "used", "sealed"];
export function parseId(value) {
    if (!/^\d+$/.test(String(value))) return null;
    const id = Number(value);
    return Number.isSafeInteger(id) && id > 0 && id <= 4294967295 ? id : null;
}

// Only accepted columns enter data. PATCH validates only supplied fields.
export function validateLegoSet(body, { partial = false } = {}) {
    const errors = [];
    const data = {};
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return { errors: ["Request body must be an object."], data };
    }
    const has = (key) => Object.hasOwn(body, key);
    if (!partial || has("name")) {
        if (typeof body.name !== "string" || !body.name.trim()) errors.push("Set name is required.");
        else if (body.name.trim().length > 100) errors.push("Set name must have at most 100 characters.");
        else data.name = body.name.trim();
    }
    if (!partial || has("setNumber")) {
        if (typeof body.setNumber !== "string" || !/^\d{1,30}$/.test(body.setNumber.trim())) errors.push("Set number must contain 1 to 30 digits.");
        else data.setNumber = body.setNumber.trim();
    }
    if (!partial || has("pieces")) {
        if (!Number.isInteger(body.pieces) || body.pieces <= 0 || body.pieces > 4294967295) errors.push("Number of pieces must be a positive integer.");
        else data.pieces = body.pieces;
    }
    if (has("price")) {
        if (body.price !== null && (typeof body.price !== "number" || !Number.isFinite(body.price) || body.price < 0 || body.price > 9999999999.99)) errors.push("Price must be a valid non-negative number.");
        else data.price = body.price;
    } else if (!partial) data.price = null;
    if (has("currency")) {
        if (body.currency !== "USD") errors.push("Currency must be USD.");
        else data.currency = body.currency;
    } else if (!partial) data.currency = "USD";
    if (has("condition")) {
        if (!CONDITIONS.includes(body.condition)) errors.push("Invalid condition.");
        else data.condition = body.condition;
    } else if (!partial) data.condition = "new";
    if (has("available")) {
        if (typeof body.available !== "boolean") errors.push("Availability must be true or false.");
        else data.available = body.available;
    } else if (!partial) data.available = true;
    if (has("category_id")) {
        if (body.category_id !== null && (!Number.isInteger(body.category_id) || body.category_id <= 0 || body.category_id > 4294967295)) errors.push("category_id must be a positive integer or null.");
        else data.category_id = body.category_id;
    } else if (!partial && !has("category")) data.category_id = null;
    // Temporary compatibility with the Stage 9 form, resolved to a foreign key in the router.
    if (!has("category_id") && has("category")) {
        if (typeof body.category !== "string" || body.category.trim().length > 50) errors.push("Invalid category.");
        else data.category = body.category.trim();
    }
    for (const key of ["image", "description", "instructionsUrl"]) {
        if (has(key)) {
            if (typeof body[key] !== "string" || Buffer.byteLength(body[key], "utf8") > 65535) errors.push(`${key} must be a valid string.`);
            else data[key] = body[key].trim();
        } else if (!partial && key !== "instructionsUrl") data[key] = "";
    }
    if (has("images")) {
        if (!Array.isArray(body.images) || !body.images.every((image) => typeof image === "string")) errors.push("Images must be an array of strings.");
        else data.images = body.images.map((image) => image.trim()).filter(Boolean);
    } else if (!partial) data.images = data.image ? [data.image] : [];
    if (!has("instructionsUrl") && data.setNumber !== undefined) {
        data.instructionsUrl = `https://www.lego.com/en-us/service/buildinginstructions/${data.setNumber}`;
    }
    return { errors, data };
}
