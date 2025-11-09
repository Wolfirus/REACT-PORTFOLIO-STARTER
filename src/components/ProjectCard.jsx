import React from "react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <Link to={`/project/${project.id}`} style={{ display: "block", border: "1px solid #e5e7eb", borderRadius: 16, overflow: "hidden" }}>
      <div>
        <img src={project.images?.[0]} alt={project.title} style={{ height: 160, width: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ padding: 16 }}>
        <h3 style={{ margin: 0 }}>{project.title}</h3>
        <p style={{ marginTop: 6, color: "#4b5563" }}>{project.description}</p>
        <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {project.technologies.map((t) => (
            <span key={t} style={{ border: "1px solid #e5e7eb", borderRadius: 999, padding: "4px 10px", fontSize: 12 }}>{t}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
