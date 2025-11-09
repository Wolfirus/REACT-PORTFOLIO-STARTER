import React, { useState } from "react";

export default function Auth({ setIsLoggedIn, setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (email && password) {
      setUser({ email });
      setIsLoggedIn(true);
    } else {
      setError("Veuillez entrer votre email et mot de passe.");
    }
  }

  return (
    <main style={{ maxWidth: 420, margin: "0 auto", padding: "0 1rem" }}>
      <div style={{ marginTop: 64, border: "1px solid #e5e7eb", borderRadius: 16, padding: 24 }}>
        <h1 style={{ marginTop: 0, textAlign: "center" }}>Connexion</h1>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #e5e7eb" }} />
          <input type="password" placeholder="Mot de passe" value={password} onChange={(e) => setPassword(e.target.value)} style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #e5e7eb" }} />
          {error && <p style={{ color: "#dc2626" }}>{error}</p>}
          <button style={{ padding: "10px 14px", borderRadius: 12, border: "1px solid #111", background: "#111", color: "#fff" }}>Se connecter</button>
        </form>
      </div>
    </main>
  );
}
