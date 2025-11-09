import React, { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Pret à POST:", { name, email, message });
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "0 1rem" }}>
      <div style={{ marginTop: 40, border: "1px solid #e5e7eb", borderRadius: 16, padding: 24 }}>
        <h1 style={{ marginTop: 0 }}>Contact</h1>
        <p style={{ color: "#6b7280" }}>Formulaire contrôlé uniquement avec useState.</p>
        <form onSubmit={handleSubmit} style={{ marginTop: 16, display: "grid", gap: 12 }}>

          <input placeholder="Nom" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #e5e7eb" }} />

          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #e5e7eb" }} />

          <textarea rows={5} placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} style={{ padding: "10px 12px", borderRadius: 12, border: "1px solid #e5e7eb" }} />

          <button style={{ padding: "10px 14px", borderRadius: 12, border: "1px solid #111", background: "#111", color: "#fff" }}>Envoyer</button>

          {sent && <p style={{ color: "#166534" }}>Message envoyé (simulation) ✅</p>}

        </form>

      </div>

    </main>

  );

}

