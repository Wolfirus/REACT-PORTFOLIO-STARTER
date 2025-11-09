import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Auth from "./pages/Auth";
import ProtectedRoute from "./routes/ProtectedRoute";
import { initialProjects } from "./data/projects";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState(initialProjects);
  const [theme, setTheme] = useState(
    typeof window !== "undefined" && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? "dark"
      : "light"
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.style.background = "#0a0a0a";
      root.style.color = "#fafafa";
    } else {
      root.style.background = "#ffffff";
      root.style.color = "#0a0a0a";
    }
  }, [theme]);

  const onLogout = () => { setIsLoggedIn(false); setUser(null); };
  const onToggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <NavBar isLoggedIn={isLoggedIn} onLogout={onLogout} onToggleTheme={onToggleTheme} theme={theme} />

      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/auth" element={<Auth setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />

          <Route
            path="/home"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Home user={user} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/projects"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Projects projects={projects} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/project/:id"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <ProjectDetail projects={projects} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/contact"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Contact />
              </ProtectedRoute>
            }
          />

          <Route path="/about" element={<ProtectedRoute isLoggedIn={isLoggedIn}><About /></ProtectedRoute>} />

          <Route path="/" element={isLoggedIn ? <Navigate to="/home" replace /> : <Navigate to="/auth" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}
