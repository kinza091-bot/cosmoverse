"use client";
export default function Home() {
  return (
    <div style={{ background: "#05060f", color: "white", minHeight: "100vh", fontFamily: "Arial", overflowX: "hidden", position: "relative" }}>
      <style>{`
        @keyframes slowFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes twinkleReal { 0%,100% { opacity: 0.3; } 50% { opacity: 1; } }
        @keyframes galaxy3D { 0%,100% { transform: rotateY(-18deg) rotateX(10deg) scale(1); } 50% { transform: rotateY(18deg) rotateX(-6deg) scale(1.05); } }
        @keyframes shoot { 0% { transform: translateX(0) translateY(0) rotate(-30deg); opacity: 0; } 10% { opacity: 1; } 100% { transform: translateX(-350px) translateY(180px) rotate(-30deg); opacity: 0; } }
        .hero-title { font-size: 68px; }
        .hero-wrap { padding: 50px 60px; }
        .nav { padding: 22px 60px; }
        .planet-box { width: 380px; height: 400px; }
        @media (max-width: 768px) {
          .nav { padding: 16px 20px !important; }
          .hero-wrap { padding: 10px 20px 30px 20px !important; flex-direction: column !important; }
          .hero-title { font-size: 52px !important; line-height: 0.95 !important; }
          .planet-box { width: 300px !important; height: 300px !important; margin-top: 10px; }
        }
      `}</style>

      {/* REALISTIC UNIVERSE BACKGROUND */}
      <img src="https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1600" alt="" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.35, pointerEvents: "none" }} />

      {/* REALISTIC STARS - DIFFERENT SIZES & COLORS */}
      {Array.from({ length: 70 }).map((_, i) => {
        const top = (i * 37 + 11) % 100;
        const left = (i * 53 + 7) % 100;
        const size = i % 5 === 0 ? 4 : i % 3 === 0 ? 3 : 1.5;
        const color = i % 4 === 0 ? "#ffe9a8" : i % 3 === 0 ? "#a5c8ff" : "#ffffff";
        return <div key={i} style={{ position: "absolute", top: `${top}%`, left: `${left}%`, width: size, height: size, background: color, borderRadius: "50%", opacity: 0.9, boxShadow: `0 0 ${size * 3}px ${color}`, animation: `twinkleReal 3s infinite`, animationDelay: `${(i % 6) * 0.5}s`, pointerEvents: "none" }}></div>
      })}

      {/* SHOOTING STAR */}
      <div style={{ position: "absolute", top: "14%", left: "78%", width: 90, height: 2, background: "linear-gradient(90deg, white, transparent)", borderRadius: 10, animation: "shoot 5s infinite", opacity: 0, pointerEvents: "none" }}></div>

      {/* NAVBAR */}
      <div className="nav" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 2 }}>
        <div style={{ fontWeight: 800, letterSpacing: 3, fontSize: 15 }}>COSMOVERSE <span style={{ color: "#818cf8" }}>•</span></div>
        <div style={{ display: "flex", gap: 18, fontSize: 14 }}>
          <a href="/" style={{ color: "white", textDecoration: "none" }}>Home</a>
          <a href="/planets" style={{ color: "white", textDecoration: "none" }}>Planets</a>
          <a href="/quiz" style={{ color: "white", textDecoration: "none" }}>Quiz</a>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="hero-wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", flexWrap: "wrap", zIndex: 2 }}>
        <div style={{ maxWidth: 520, animation: "fadeUp 0.8s ease" }}>
          <p style={{ color: "#a5b4fc", letterSpacing: 3, fontSize: 12, fontWeight: 700, margin: 0 }}>EXPLORE THE UNIVERSE</p>
          <h1 className="hero-title" style={{ margin: "12px 0", lineHeight: 1, fontWeight: 900 }}>COSMO<br />VERSE<span style={{ color: "#818cf8" }}>.</span></h1>
          <p style={{ fontSize: 17, opacity: 0.65, lineHeight: 1.6 }}>Welcome to the world of universe. Discover planets, learn real space facts and test your knowledge.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
            <a href="/planets"><button style={{ padding: "13px 22px", borderRadius: 30, border: "none", background: "white", color: "black", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Explore Planets →</button></a>
            <a href="/quiz"><button style={{ padding: "13px 22px", borderRadius: 30, border: "1px solid rgba(255,255,255,0.25)", background: "rgba(255,255,255,0.08)", color: "white", fontWeight: 600, fontSize: 15, cursor: "pointer" }}>Play Quiz</button></a>
          </div>

          {/* CLICKABLE STATS */}
          <div style={{ display: "flex", gap: 14, marginTop: 35 }}>
            <a href="/planets" style={{ textDecoration: "none", color: "white", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", padding: "12px 16px", borderRadius: 16, textAlign: "center", flex: 1 }}><b style={{ fontSize: 20 }}>8</b><br /><span style={{ fontSize: 12, opacity: 0.7 }}>Planets →</span></a>
            <a href="/facts" style={{ textDecoration: "none", color: "white", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", padding: "12px 16px", borderRadius: 16, textAlign: "center", flex: 1 }}><b style={{ fontSize: 20 }}>100+</b><br /><span style={{ fontSize: 12, opacity: 0.7 }}>Facts →</span></a>
            <a href="/experience" style={{ textDecoration: "none", color: "white", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", padding: "12px 16px", borderRadius: 16, textAlign: "center", flex: 1 }}><b style={{ fontSize: 20 }}>3D</b><br /><span style={{ fontSize: 12, opacity: 0.7 }}>Experience →</span></a>
          </div>
        </div>
            <div className="planet-box" style={{ position: "relative", animation: "slowFloat 6s ease-in-out infinite" }}>
  {/* ANDROMEDA - REAL WALI, NO FAKE BLUE GLOW */}
  <div style={{ 
    width: "100%", 
    height: "100%", 
    borderRadius: "50%", 
    overflow: "hidden",
    // Kinare halke se ghul jayenge - koi hard gol line nahi lagegi
    WebkitMaskImage: "radial-gradient(circle, black 72%, transparent 98%)",
    maskImage: "radial-gradient(circle, black 72%, transparent 98%)"
  }}>
    <img 
      src="https://upload.wikimedia.org/wikipedia/commons/9/98/Andromeda_Galaxy_%28with_h-alpha%29.jpg" 
      alt="Andromeda Galaxy - Real NASA"
      style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.05)" }} 
    />
  </div>

  <div style={{ position: "absolute", bottom: 10, left: 0, background: "rgba(0,0,0,0.65)", padding: "12px 16px", borderRadius: 16, fontSize: 13 }}>
    <b>Andromeda Galaxy</b><br /><span style={{ opacity: 0.8 }}>2.5 Million Light Years Away</span>
  </div>
</div>
      </div>
    </div>
  );
}