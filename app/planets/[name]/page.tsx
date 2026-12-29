
import Link from "next/link";

const data: any = {
  mercury: { name: "Mercury", color: "#a8a29e", img: "https://upload.wikimedia.org/wikipedia/commons/3/30/Mercury_in_color_-_Prockter07_centered.jpg", tag: "Smallest Planet - Closest to Sun!", desc: "Mercury is the smallest planet and closest to the Sun. Its surface is covered with craters like our Moon. One day on Mercury is 59 Earth days long!", dist: "77 Million km", temp: "167°C", size: "4,879 km", moons: "0 Moons", fact: "Mercury has the biggest temperature swing - from 430°C in day to -180°C at night!" },
  venus: { name: "Venus", color: "#f59e0b", img: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg", tag: "Hottest Planet - Morning Star!", desc: "Venus is the hottest planet because of its thick CO2 atmosphere. It spins backwards! It is the brightest planet in our sky.", dist: "261 Million km", temp: "464°C", size: "12,104 km", moons: "0 Moons", fact: "One day on Venus is longer than one year on Venus!" },
  earth: { name: "Earth", color: "#22d3ee", img: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg", tag: "Our Home - Only Planet with Life!", desc: "Earth is the only planet known to have life. 71% of Earth is covered with water. It is the perfect distance from the Sun!", dist: "150 Million km", temp: "15°C", size: "12,742 km", moons: "1 Moon", fact: "Earth is the densest planet in our Solar System!" },
  mars: { name: "Mars", color: "#f97316", img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg", tag: "The Red Planet - Home of Robots!", desc: "Mars is red because of iron rust on its surface. It has the tallest volcano in the solar system - Olympus Mons!", dist: "225 Million km", temp: "-65°C", size: "6,779 km", moons: "2 Moons", fact: "Sunsets on Mars look BLUE, not orange!" },
  jupiter: { name: "Jupiter", color: "#fb923c", img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg", tag: "Biggest Planet in Solar System!", desc: "Jupiter is so big, 1,300 Earths can fit inside it! Its Great Red Spot is a storm bigger than Earth that has raged for 300+ years.", dist: "778 Million km", temp: "-110°C", size: "139,820 km", moons: "95 Moons", fact: "Jupiter protects Earth like a shield - it pulls dangerous asteroids towards itself!" },
  saturn: { name: "Saturn", color: "#fde68a", img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg", tag: "Ringed Giant - Most Beautiful!", desc: "Saturn's rings are made of billions of ice pieces! It is so light, it would float in water!", dist: "1.4 Billion km", temp: "-140°C", size: "116,460 km", moons: "146 Moons", fact: "Saturn's rings are 280,000 km wide but only 10 meters thick!" },
  uranus: { name: "Uranus", color: "#67e8f9", img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg", tag: "Ice Giant - Rolls on its Side!", desc: "Uranus is tilted 98 degrees, so it rolls around the Sun on its side! It is made of icy methane which makes it blue-green.", dist: "2.9 Billion km", temp: "-195°C", size: "50,724 km", moons: "28 Moons", fact: "Uranus was the first planet found by a telescope!" },
  neptune: { name: "Neptune", color: "#3b82f6", img: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg", tag: "Coldest & Farthest Planet!", desc: "Neptune is the farthest planet from the Sun. It has the fastest winds in the solar system - up to 2,100 km/h!", dist: "4.5 Billion km", temp: "-200°C", size: "49,244 km", moons: "16 Moons", fact: "Neptune was found by maths before anyone saw it in a telescope!" },
};
export async function generateStaticParams() {
  return [
    { name: "mercury" },
    { name: "venus" },
    { name: "earth" },
    { name: "mars" },
    { name: "jupiter" },
    { name: "saturn" },
    { name: "uranus" },
    { name: "neptune" },
  ];
}

export default async function PlanetDetail({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const p = data[name.toLowerCase()];
  if (!p) return <div style={{ background: "#05060f", color: "white", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>Planet not found! <Link href="/planets" style={{ color: "#a5b4fc", marginLeft: 8 }}>Go Back</Link></div>;

  return (
    <div style={{ background: "#05060f", color: "white", minHeight: "100vh", padding: "30px 20px", fontFamily: "Arial" }}>
      <Link href="/planets" style={{ color: "#a5b4fc", textDecoration: "none", fontWeight: 700 }}>← Back to Planets</Link>
      <div style={{ maxWidth: 800, margin: "30px auto", textAlign: "center" }}>
        <div style={{ width: 260, height: 260, borderRadius: "50%", overflow: "hidden", margin: "0 auto", boxShadow: `0 0 80px ${p.color}55` }}>
          <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <h1 style={{ fontSize: 52, margin: "20px 0 6px 0" }}>{p.name} <span style={{ color: p.color }}>●</span></h1>
        <p style={{ opacity: 0.7, fontSize: 17 }}>{p.tag}</p>
        <p style={{ lineHeight: 1.7, fontSize: 16, opacity: 0.85, marginTop: 16 }}>{p.desc}</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 28 }}>
          <div style={{ background: "rgba(255,255,255,0.08)", padding: 14, borderRadius: 16 }}><b>{p.dist}</b><br /><span style={{ fontSize: 12, opacity: 0.6 }}>Distance</span></div>
          <div style={{ background: "rgba(255,255,255,0.08)", padding: 14, borderRadius: 16 }}><b>{p.temp}</b><br /><span style={{ fontSize: 12, opacity: 0.6 }}>Temperature</span></div>
          <div style={{ background: "rgba(255,255,255,0.08)", padding: 14, borderRadius: 16 }}><b>{p.size}</b><br /><span style={{ fontSize: 12, opacity: 0.6 }}>Diameter</span></div>
          <div style={{ background: "rgba(255,255,255,0.08)", padding: 14, borderRadius: 16 }}><b>{p.moons}</b><br /><span style={{ fontSize: 12, opacity: 0.6 }}>Moons</span></div>
        </div>

        <div style={{ background: p.color, color: "#000", padding: "16px 20px", borderRadius: 16, marginTop: 20, fontWeight: 600 }}>💡 Did You Know? {p.fact}</div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24 }}>
          <Link href="/planets"><button style={{ padding: "12px 20px", borderRadius: 30, border: "none", background: "white", fontWeight: 700, cursor: "pointer" }}>All Planets →</button></Link>
          <Link href="/quiz"><button style={{ padding: "12px 20px", borderRadius: 30, border: "1px solid rgba(255,255,255,0.3)", background: "transparent", color: "white", fontWeight: 600, cursor: "pointer" }}>Play Quiz</button></Link>
        </div>
      </div>
    </div>
  );
}