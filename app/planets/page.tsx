"use client";
import Link from "next/link";

const planets = [
  { name: "Mercury", desc: "Smallest Planet - Closest to Sun!", color: "#a8a29e", img: "https://upload.wikimedia.org/wikipedia/commons/3/30/Mercury_in_color_-_Prockter07_centered.jpg", temp: "167°C", day: "59 Earth Days" },
  { name: "Venus", desc: "Hottest Planet - Morning Star!", color: "#f59e0b", img: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg", temp: "464°C", day: "243 Earth Days" },
  { name: "Earth", desc: "Our Home - Only Planet with Life!", color: "#22d3ee", img: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg", temp: "15°C", day: "24 Hours" },
  { name: "Mars", desc: "The Red Planet - Home of Robots!", color: "#f97316", img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg", temp: "-65°C", day: "24.6 Hours" },
  { name: "Jupiter", desc: "Biggest Planet in Solar System!", color: "#fb923c", img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg", temp: "-110°C", day: "10 Hours" },
  { name: "Saturn", desc: "Ringed Giant - Most Beautiful!", color: "#fde68a", img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg", temp: "-140°C", day: "10.7 Hours" },
  { name: "Uranus", desc: "Ice Giant - Rolls on its Side!", color: "#67e8f9", img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg", temp: "-195°C", day: "17 Hours" },
  { name: "Neptune", desc: "Coldest & Farthest Planet!", color: "#3b82f6", img: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg", temp: "-200°C", day: "16 Hours" },
];

export default function Planets() {
  return (
    <div style={{ background: "#05060f", color: "white", minHeight: "100vh", padding: "30px 20px", fontFamily: "Arial" }}>
      <Link href="/" style={{ color: "#a5b4fc", textDecoration: "none", fontWeight: 700 }}>← Back to Home</Link>
      <h1 style={{ fontSize: 44, margin: "18px 0 6px 0" }}>Explore Planets 🪐</h1>
      <p style={{ opacity: 0.6, marginBottom: 28 }}>Click any planet to see its details!</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20, maxWidth: 1100, margin: "0 auto" }}>
        {planets.map((p) => (
          <Link key={p.name} href={`/planets/${p.name.toLowerCase()}`} style={{ textDecoration: "none", color: "white" }}>
            <div style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 20, padding: 18, textAlign: "center" }}>
              <div style={{ width: 130, height: 130, borderRadius: "50%", overflow: "hidden", margin: "0 auto" }}>
                <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <h2 style={{ margin: "16px 0 4px 0", fontSize: 22 }}>{p.name} <span style={{ color: p.color }}>●</span></h2>
              <p style={{ fontSize: 13, opacity: 0.7, minHeight: 32, margin: "0 0 8px 0" }}>{p.desc}</p>
              <p style={{ fontSize: 12, opacity: 0.5, margin: "0 0 14px 0" }}>{p.temp} • {p.day}</p>
              <div style={{ background: p.color, color: "#000", fontWeight: 700, padding: "10px", borderRadius: 30, fontSize: 14 }}>Explore →</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}