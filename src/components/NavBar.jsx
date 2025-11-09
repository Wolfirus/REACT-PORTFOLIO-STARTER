import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function NavBar({ isLoggedIn, onLogout, onToggleTheme, theme }) {
  const { pathname } = useLocation();
  const active = (path) => (pathname === path ? { textDecoration: "underline" } : undefined);

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 50, backdropFilter: "blur(6px)", borderBottom: "1px solid #e5e7eb" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1rem", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link to={isLoggedIn ? "/home" : "/"} style={{ fontWeight: 700, fontSize: 18 }}>MyPortfolio</Link>
        {isLoggedIn && (
          <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Link style={active("/home")} to="/home">Accueil</Link>
            <Link style={active("/projects")} to="/projects">Projets</Link>
            <Link style={active("/contact")} to="/contact">Contact</Link>
            <button onClick={onToggleTheme}>{theme === "dark" ? "Light" : "Dark"}</button>
            <button onClick={onLogout}>Déconnexion</button>
          </nav>
        )}
      </div>
    </header>
  );
}
