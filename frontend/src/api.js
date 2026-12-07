
/* =====================================================
   BRICKSTORE - STAGE 11
   Express API configuration and CRUD operations
   ===================================================== */

// API configuration
export const API_URL =
    import.meta.env.VITE_API_URL ?? "http://localhost:3001";

const TOKEN_KEY = "brickstore_token";
export function getToken() { return localStorage.getItem(TOKEN_KEY); }
export function setToken(token) {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
}
let onUnauthorized = () => {};
export function setUnauthorizedHandler(handler) { onUnauthorized = handler; }

// Common function for all HTTP requests
async function request(path, options = {}) {
    const token = getToken();
    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers
        }
    });

    // Handle unsuccessful HTTP responses
    // Read the error message returned by the Express server
    if (!res.ok) {
        const body = await res.json().catch(() => ({}));

        if (res.status === 401 && token && token === getToken() && !path.startsWith("/auth/")) onUnauthorized();
        throw new Error(
            body?.error || `Server error: ${res.status}`
        );
    }

    // Handle responses without a body
    if (res.status === 204) {
        return null;
    }

    return res.json();
}

// =====================================================
// GET - Fetch all LEGO sets
// =====================================================

export function fetchLegoSets() {
    return request("/legoSets");
}

// =====================================================
// GET - Fetch an individual LEGO set
// =====================================================

export function fetchLegoSet(id) {
    return request(`/legoSets/${encodeURIComponent(id)}`);
}

// =====================================================
// POST - Create a new LEGO set
// =====================================================

export function createLegoSet(legoSet) {
    return request("/legoSets", {
        method: "POST",
        body: JSON.stringify(legoSet)
    });
}

// =====================================================
// PATCH - Update an existing LEGO set
// =====================================================

export function updateLegoSet(id, changes) {
    return request(`/legoSets/${encodeURIComponent(id)}`, {
        method: "PATCH",
        body: JSON.stringify(changes)
    });
}

// =====================================================
// DELETE - Remove a LEGO set
// =====================================================

export function deleteLegoSet(id) {
    return request(`/legoSets/${encodeURIComponent(id)}`, {
        method: "DELETE"
    });
}
export function fetchCategories() {
    return request("/categories");
}

export function login(email, parola) {
    return request("/auth/login", { method: "POST", body: JSON.stringify({ email, parola }) });
}
export function register(nume, email, parola) {
    return request("/auth/register", { method: "POST", body: JSON.stringify({ nume, email, parola }) });
}
export function fetchMe() { return request("/auth/me"); }
