import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./AuthForm.module.css";
export default function LoginPage() {
    const { user, checking, login } = useAuth();
    const location = useLocation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const destination = location.state?.from?.pathname || "/";
    if (checking) return <p className="info">Checking session...</p>;
    if (user) return <Navigate to={destination} replace />;
    async function handleSubmit(e) {
        e.preventDefault();
        if (busy) return;
        if (!email.trim() || !password) { setError("Enter your email and password."); return; }
        setBusy(true); setError("");
        try { await login(email.trim(), password); }
        catch (err) { setError(err.message); }
        finally { setBusy(false); }
    }
    return <main className="container"><section className={`panel ${styles.wrap}`}>
        <p className={styles.eyebrow}>YOUR LEGO COLLECTION</p>
        <h2>Welcome back</h2>
        <p className={styles.subtitle}>Sign in to manage your BrickStore inventory.</p>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" data-testid="login-email" required /></label>
                <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" data-testid="login-password" required /></label>
            {error && <p className={styles.error} role="alert" data-testid="login-error">{error}</p>}
            <button type="submit" disabled={busy} data-testid="login-submit">{busy ? "Please wait..." : "Login"}</button>
        </form>
        <p className={styles.alt}>New to BrickStore? <Link to="/register">Create an account</Link></p>
        <p className={styles.demo}>Demo: ana@brickstore.local or bogdan@brickstore.local<br />Password: parola123</p>
    </section></main>;
}
