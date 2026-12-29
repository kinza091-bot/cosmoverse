export default function Facts() {
  const facts = [
    {
      title: "Mercury",
      desc: "The smallest planet. One year on Mercury is only 88 days!",
      img: "https://upload.wikimedia.org/wikipedia/commons/3/30/Mercury_in_color_-_Prockter07_centered.jpg",
    },
    {
      title: "Venus",
      desc: "A day on Venus is longer than its year! It spins backwards.",
      img: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-real_color.jpg",
    },
    {
      title: "Earth",
      desc: "Only planet with life. 71% of Earth is covered with water!",
      img: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
    },
    {
      title: "Mars",
      desc: "Sunset on Mars looks BLUE because of its thin atmosphere!",
      img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg",
    },
    {
      title: "Jupiter",
      desc: "A giant storm has been raging on Jupiter for more than 300 years!",
      img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg",
    },
    {
      title: "Saturn",
      desc: "Saturn is so light, it can float on water! It has beautiful rings.",
      img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg",
    },
    {
      title: "Uranus",
      desc: "Uranus rotates on its side, like a rolling ball in space!",
      img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Uranus2.jpg",
    },
    {
      title: "Neptune",
      desc: "It rains diamonds on Neptune! Winds blow at 2000 km/h!",
      img: "https://upload.wikimedia.org/wikipedia/commons/5/56/Neptune_Full.jpg",
    },
  ];

  return (
    <div style={{ background: "#05060f", color: "white", minHeight: "100vh", padding: 20, fontFamily: "Arial" }}>
      <a href="/" style={{ color: "#a5b4fc", textDecoration: "none" }}>← Back to Home</a>
      <h1 style={{ fontSize: 34, margin: "20px 0 4px" }}>100+ Space Facts 🤯</h1>
      <p style={{ opacity: 0.6, marginTop: 0 }}>Tap and explore amazing facts about all 8 planets!</p>

      {facts.map((f) => (
        <div key={f.title} style={{ background: "rgba(255,255,255,0.08)", borderRadius: 20, marginTop: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)" }}>
          <img src={f.img} alt={f.title} style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }} />
          <div style={{ padding: 16 }}>
            <b style={{ fontSize: 19 }}>{f.title}</b>
            <p style={{ opacity: 0.7, margin: "6px 0 0", lineHeight: 1.5 }}>{f.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}