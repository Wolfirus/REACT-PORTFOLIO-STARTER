import React from "react";
import Header from "../components/Header";

export default function Home({ user }) {
  return (
    <main style={{ maxWidth: 1120, margin: "0 auto", padding: "0 1rem" }}>
      <Header user={user} />
    </main>
  );
}
