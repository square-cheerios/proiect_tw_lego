import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";
export default function RegisterPage() {
    const { user, checking, register } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const destination = "/";
    if (checking) return <p className="info">Checking session...</p>;
    if (user) return <Navigate to={destination} replace />;
    async function handleSubmit(e) {
        e.preventDefault();
        if (busy) return;
        if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError("Enter a valid name and email."); return; }
        if (password.length < 8 || new TextEncoder().encode(password).length > 72) { setError("Password must have at least 8 characters and at most 72 UTF-8 bytes."); return; }
        if (password !== confirmation) { setError("Passwords do not match."); return; }
        setBusy(true); setError("");
        try { await register(name.trim(), email.trim(), password); }
        catch (err) { setError(err.message); }
        finally { setBusy(false); }
    }
    return <main className="container"><section className={`panel ${styles.wrap}`}>
        <p className={styles.eyebrow}>YOUR LEGO COLLECTION</p>
        <h2>Create your account</h2>
        <p className={styles.subtitle}>Start building your personal inventory.</p>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <label>Name<input type="text" value={name} onChange={e => setName(e.target.value)} autoComplete="name" data-testid="register-name" required /></label>
                <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" data-testid="register-email" required /></label>
                <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" data-testid="register-password" required /></label>
                <label>Confirm password<input type="password" value={confirmation} onChange={e => setConfirmation(e.target.value)} autoComplete="new-password" data-testid="register-confirmation" required /></label>
            {error && <p className={styles.error} role="alert" data-testid="register-error">{error}</p>}
            <button type="submit" disabled={busy} data-testid="register-submit">{busy ? "Please wait..." : "Create account"}</button>
        </form>
        <p className={styles.alt}>Already have an account? <Link to="/login">Login</Link></p>
        
    </section></main>;
}
