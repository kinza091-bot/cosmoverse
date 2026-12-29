"use client";
import { useState } from "react";

export default function Exp() {
  const [spin, setSpin] = useState(0);
  const [current, setCurrent] = useState(0);

  const planets = [
    { name: "Mercury", img: "https://upload.wikimedia.org/wikipedia/commons/3/30/Mercury_in_color_-_Prockter07_centered.jpg" },
    { name: "Venus", img: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg" },
    { name: "Earth", img: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg" },
    { name: "Mars", img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg" },
    { name: "Jupiter", img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg" },
    { name: "Saturn", img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg" },
    { name: "Uranus", img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg" },
    { name: "Neptune", img: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg" },
  ];

  return (
    <div style={{ background: "#05060f", color: "white", minHeight: "100vh", fontFamily: "Arial", position: "relative", overflow: "hidden" }}>
      {/* REAL UNIVERSE BACKGROUND */}
      <img src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200" alt="Real Universe" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.4 }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(to bottom, rgba(5,6,15,0.3), rgba(5,6,15,0.9))" }}></div>

      <div style={{ position: "relative", zIndex: 2, padding: 20, textAlign: "center" }}>
        <a href="/" style={{ color: "#a5b4fc", textDecoration: "none", display: "block", textAlign: "left" }}>← Back to Home</a>
        <h1 style={{ fontSize: 34, margin: "10px 0 4px" }}>3D Experience</h1>
        <p style={{ opacity: 0.7, margin: 0 }}>Tap the planet to spin it! Choose any planet below.</p>

        {/* REAL PLANET IMAGE */}
        <div onClick={() => setSpin(spin + 90)} style={{ cursor: "pointer", margin: "30px auto 10px", width: 260, height: 260 }}>
          <img src={planets[current].img} alt={planets[current].name} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%", boxShadow: "0 0 80px rgba(168,85,247,0.8)", transform: `rotate(${spin}deg)`, transition: "0.6s" }} />
        </div>

        <h2 style={{ margin: "10px 0" }}>{planets[current].name}</h2>
      <button onClick={() => setSpin(spin + 90)} style={{ padding: "13px 28px", borderRadius: 30, border: "none", background: "white", color: "black", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>Spin Planet</button>
        <p style={{ marginTop: 12, opacity: 0.6, fontSize: 13 }}>Tap count: {spin / 90}</p>

        {/* PLANET SELECTOR */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginTop: 22 }}>
          {planets.map((p, i) => (
            <div key={p.name} onClick={() => { setCurrent(i); setSpin(0); }} style={{ cursor: "pointer", textAlign: "center", opacity: current === i ? 1 : 0.6 }}>
              <img src={p.img} alt={p.name} style={{ width: 52, height: 52, objectFit: "cover", borderRadius: "50%", border: current === i ? "3px solid white" : "2px solid rgba(255,255,255,0.3)" }} />
              <p style={{ fontSize: 11, margin: "4px 0 0" }}>{p.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}