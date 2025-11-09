import React from "react";

export default function SearchBar({ q, setQ, category, setCategory }) {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <input
        placeholder="Recherche…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        style={{ padding: "8px 12px", borderRadius: 12, border: "1px solid #e5e7eb", outline: "none" }}
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: "8px 12px", borderRadius: 12, border: "1px solid #e5e7eb" }}
      >
        <option value="all">Toutes catégories</option>
        <option value="frontend">Frontend</option>
        <option value="backend">Backend</option>
        <option value="fullstack">Full‑stack</option>
      </select>
    </div>
  );
}
