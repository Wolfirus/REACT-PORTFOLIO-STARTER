import React from "react";

export default function Header({ user }) {
  return (
    <section style={{ display: "grid", gap: 16, gridTemplateColumns: "1.2fr 0.8fr", alignItems: "start", marginTop: 40 }}>
      <div style={{ border: "1px solid #e5e7eb", borderRadius: 16, padding: 24 }}>
        <h1 style={{ fontSize: 28, margin: 0 }}>Bienvenue{user?.email ? `, ${user.email}` : ""} 👋</h1>
        <p style={{ marginTop: 8, color: "#4b5563" }}>
          Ceci est un portfolio interactif construit avec React, React Router et useState.
        </p>
        <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {"React, React Router, useState".split(", ").map((t) => (
            <span key={t} style={{ border: "1px solid #e5e7eb", borderRadius: 999, padding: "4px 10px", fontSize: 12 }}>{t}</span>
          ))}
        </div>
      </div>
      <div style={{ border: "1px solid #e5e7eb", borderRadius: 16, padding: 24 }}>
        <img alt="Profile" style={{ height: 192, width: "100%", objectFit: "cover", borderRadius: 12 }} src="https://images.unsplash.com/photo-1527980965255-d3b416303d12" />
        <p style={{ marginTop: 12, color: "#4b5563" }}>Brève introduction : développeur(euse) passionné(e) par le web.</p>
      </div>
    </section>
  );
}
