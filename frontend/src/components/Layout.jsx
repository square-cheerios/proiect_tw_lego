import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import styles from "./Layout.module.css";

function getInitialTheme() {
  const theme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  document.documentElement.dataset.theme = theme;
  return theme;
}

export default function Layout() {
  const { user, logout, checking } = useAuth();
  const navigate = useNavigate();
  function handleLogout() { logout(); navigate("/login", { replace: true }); }
  const [theme, setTheme] = useState(getInitialTheme);

  function handleThemeToggle() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }

  function navClass({ isActive }) {
    return [styles["nav-link"], isActive && styles["nav-link-active"]]
      .filter(Boolean)
      .join(" ");
  }

  return (
    <>
      <header className={styles["app-header"]}>
        <button
          type="button"
          className={styles["theme-switch"]}
          onClick={handleThemeToggle}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          aria-pressed={theme === "dark"}
          title="Switch theme"
        >
          <span className={`${styles["theme-icon"]} ${styles.sun}`} aria-hidden="true">☀</span>
          <span className={styles["switch-track"]}>
            <span className={styles["switch-thumb"]} />
          </span>
          <span className={`${styles["theme-icon"]} ${styles.moon}`} aria-hidden="true">☾</span>
        </button>

        <div className={styles["floating-bricks"]} aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => (
            <span
              key={index}
              className={`${styles.brick} ${styles[`brick-${index + 1}`]}`}
            />
          ))}
        </div>

        <div className={styles["header-content"]}>
          <h1>BrickStore</h1>
          <p className={styles["header-description"]}>
            Manage your LEGO store inventory
          </p>
          <nav className={styles["app-navigation"]} data-testid="nav" aria-label="Main navigation">
            {user && <NavLink to="/" end className={navClass}>Inventory</NavLink>}
            <NavLink to="/despre" className={navClass}>About</NavLink>
            {!checking && (user ? <>
              <span className={styles.user}>{user.nume}</span>
              <button type="button" className={styles.logout} onClick={handleLogout} data-testid="logout">Logout</button>
            </> : <>
              <NavLink to="/login" className={navClass}>Login</NavLink>
              <NavLink to="/register" className={navClass}>Register</NavLink>
            </>)}
          </nav>
        </div>
      </header>

      <Outlet />

      <footer className={styles["app-footer"]}>
        Web Technologies Project · BrickStore
      </footer>
    </>
  );
}
