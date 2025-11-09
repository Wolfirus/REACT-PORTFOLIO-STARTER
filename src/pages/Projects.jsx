import React, { useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProjectCard from "../components/ProjectCard";

export default function Projects({ projects }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const hay = (p.title + p.description + p.longDescription).toLowerCase();
      const matchQ = hay.includes(q.toLowerCase());
      const matchC = category === "all" || p.category === category;
      return matchQ && matchC;
    });
  }, [projects, q, category]);

  return (
    <main style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1rem" }}>
      <div style={{ marginTop: 40, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <h1 style={{ margin: 0 }}>Projets</h1>
        <SearchBar q={q} setQ={setQ} category={category} setCategory={setCategory} />
      </div>

      <div style={{ marginTop: 24, display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
        {filtered.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
        {filtered.length === 0 && (
          <p style={{ color: "#6b7280" }}>Aucun projet ne correspond à votre recherche.</p>
        )}
      </div>
    </main>
  );
}
