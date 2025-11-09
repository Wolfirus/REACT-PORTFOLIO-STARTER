import React from "react";

export default function Footer() {
  return (
    <footer style={{ marginTop: 64, borderTop: "1px solid #e5e7eb", padding: 24, color: "#6b7280", fontSize: 14 }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p>© {new Date().getFullYear()} MyPortfolio. Tous droits réservés.</p>
        <div style={{ display: "flex", gap: 12 }}>
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
          <a href="#">Email</a>
        </div>
      </div>
    </footer>
  );
}
