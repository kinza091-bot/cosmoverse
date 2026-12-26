"use client";
import { useState } from "react";

export default function Planets() {
  const [selected, setSelected] = useState<any>(null);

  const planets = [
    {
      name: "Mars",
      desc: "The Red Planet - Home of Robots!",
      emoji: "🔴",
      color: "#ef4444",
      img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg",
      detail: "Mars is the 4th planet from the Sun. It looks red because its soil has iron in it.",
    },
    {
      name: "Earth",
      desc: "Our Home - Only Planet with Life!",
      emoji: "🌍",
      color: "#3b82f6",
      img: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
      detail: "Earth is our home. It is the only planet with water, air and life. 71% is water!",
    },
    {
      name: "Jupiter",
      desc: "Biggest Planet in Solar System!",
      emoji: "🟠",
      color: "#f97316",
      img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg",
      detail: "Jupiter is the biggest planet. 1300 Earths can fit inside it! Its Red Spot is a 300 year old storm.",
    },
    {
      name: "Neptune",
      desc: "Coldest & Farthest Planet!",
      emoji: "🔵",
      color: "#6366f1",
      img: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg",
      detail: "Neptune is the farthest planet. It is -200°C cold and winds blow at 2000km/hour!",
    },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#020617", color: "white", padding: 40, fontFamily: "sans-serif" }}>
      <a href="/" style={{ color: "#a78bfa", textDecoration: "none", fontWeight: "bold" }}>← Back to Home</a>

      <h1 style={{ fontSize: 48, fontWeight: "bold", marginTop: 20 }}>Explore Planets 🪐</h1>
      <p style={{ color: "#cbd5e1" }}>Click any planet to see its details!</p>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 30 }}>
        {planets.map((p) => (
          <div key={p.name} style={{ background: "#1e293b", padding: 25, borderRadius: 20, width: 240, textAlign: "center", border: "1px solid #334155" }}>
            <div style={{ width: 150, height: 150, borderRadius: "50%", overflow: "hidden", margin: "0 auto", boxShadow: `0 0 40px ${p.color}` }}>
              <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.6)", filter: "contrast(1.2) saturate(1.3)" }} />
            </div>
            <h2 style={{ marginTop: 15, fontSize: 24 }}>{p.name} {p.emoji}</h2>
            <p style={{ color: "#cbd5e1", fontSize: 14, minHeight: 40 }}>{p.desc}</p>
            <button onClick={() => setSelected(p)} style={{ marginTop: 10, padding: "10px 22px", background: p.color, border: "none", borderRadius: 20, color: "white", fontWeight: "bold", cursor: "pointer" }}>Explore →</button>
          </div>
        ))}
      </div>

      {selected && (
        <div style={{ marginTop: 30, background: "#0f172a", padding: 25, borderRadius: 20, border: `2px solid ${selected.color}`, display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ width: 120, height: 120, borderRadius: "50%", overflow: "hidden", flexShrink: 0, boxShadow: `0 0 30px ${selected.color}` }}>
            <img src={selected.img} alt={selected.name} style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.6)", filter: "contrast(1.2) saturate(1.3)" }} />
          </div>
          <div style={{ flex: 1, minWidth: 250 }}>
            <h2 style={{ fontSize: 30, margin: 0 }}>You Selected: {selected.name} {selected.emoji}</h2>
            <p style={{ fontSize: 17, color: "#e2e8f0", lineHeight: 1.6 }}>{selected.detail}</p>
            <button onClick={() => setSelected(null)} style={{ padding: "8px 20px", background: "white", color: "black", border: "none", borderRadius: 20, marginTop: 10, fontWeight: "bold", cursor: "pointer" }}>Close ✕</button>
          </div>
        </div>
      )}
    </div>
  );
}