import React from "react";
import { Link, useParams } from "react-router-dom";

export default function ProjectDetail({ projects }) {
  const { id } = useParams();
  const project = projects.find((p) => String(p.id) === String(id));

  if (!project) {
    return (
      <main style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1rem" }}>
        <div style={{ marginTop: 40, border: "1px solid #e5e7eb", borderRadius: 16, padding: 24 }}>
          <p>Projet introuvable.</p>
          <Link to="/projects">← Retour aux projets</Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1rem" }}>
      <article style={{ marginTop: 40, display: "grid", gap: 24, gridTemplateColumns: "1fr 1fr" }}>
        <div style={{ border: "1px solid #e5e7eb", borderRadius: 16, padding: 16 }}>
          <img src={project.images?.[0]} alt={project.title} style={{ height: 320, width: "100%", objectFit: "cover", borderRadius: 12 }} />
        </div>
        <div style={{ border: "1px solid #e5e7eb", borderRadius: 16, padding: 24 }}>
          <h1 style={{ marginTop: 0 }}>{project.title}</h1>
          <p style={{ color: "#374151" }}>{project.longDescription}</p>
          <div style={{ marginTop: 12, display: "flex", gap: 8, flexWrap: "wrap" }}>
            {project.technologies.map((t) => (
              <span key={t} style={{ border: "1px solid #e5e7eb", borderRadius: 999, padding: "4px 10px", fontSize: 12 }}>{t}</span>
            ))}
          </div>
          <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
            <a href={project.links.demo}>Demo</a>
            <a href={project.links.repo}>Code source</a>
          </div>
          <Link style={{ display: "inline-block", marginTop: 16 }} to="/projects">← Retour aux projets</Link>
        </div>
      </article>
    </main>
  );
}
