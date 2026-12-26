"use client";
export default function Home() {
  return (
    <div style={{ background: "#05060f", color: "white", minHeight: "100vh", fontFamily: "Inter, Arial, sans-serif", overflow: "hidden", position: "relative" }}>
      <style>{`
        @keyframes slowFloat { 0%,100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-12px) rotate(2deg); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes twinkleReal { 0%,100% { opacity: 0.3; } 50% { opacity: 1; } }
        @keyframes shoot { 0% { transform: translateX(0) translateY(0) rotate(-30deg); opacity: 0; } 10% { opacity: 1; } 100% { transform: translateX(-350px) translateY(180px) rotate(-30deg); opacity: 0; } }
      `}</style>

      {/* REALISTIC STARS - FIXED, NO ERROR */}
      {Array.from({ length: 80 }).map((_, i) => {
        const top = (i * 37 + 11) % 100;
        const left = (i * 53 + 7) % 100;
        const size = (i % 3) + 1;
        const delay = (i % 6) * 0.4;
        const duration = 2 + (i % 4) * 0.7;
        return (
          <div key={i} style={{
            position: "absolute",
            top: `${top}%`,
            left: `${left}%`,
            width: size,
            height: size,
            background: "white",
            borderRadius: "50%",
            opacity: 0.8,
            boxShadow: size === 3 ? "0 0 8px white, 0 0 14px rgba(255,255,255,0.6)" : "0 0 3px white",
            animation: `twinkleReal ${duration}s infinite`,
            animationDelay: `${delay}s`,
            pointerEvents: "none",
          }}></div>
        )
      })}

      {/* SHOOTING STAR - FIXED */}
      <div style={{ position: "absolute", top: "14%", left: "78%", width: 90, height: 2, background: "linear-gradient(90deg, white, transparent)", borderRadius: 10, animation: "shoot 5s infinite", opacity: 0, pointerEvents: "none" }}></div>

      {/* Soft premium glow */}
      <div style={{ position: "absolute", top: "-200px", right: "-100px", width: 700, height: 700, background: "radial-gradient(circle, rgba(99,102,241,0.28) 0%, transparent 65%)", borderRadius: "50%", pointerEvents: "none" }}></div>
      <div style={{ position: "absolute", bottom: "-200px", left: "-100px", width: 500, height: 500, background: "radial-gradient(circle, rgba(219,39,119,0.18) 0%, transparent 65%)", borderRadius: "50%", pointerEvents: "none" }}></div>

      {/* NAVBAR */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 60px", position: "relative", zIndex: 2 }}>
        <div style={{ fontWeight: 800, letterSpacing: 3, fontSize: 15 }}>COSMOVERSE <span style={{ color: "#818cf8" }}>•</span></div>
        <div style={{ display: "flex", gap: 25, fontSize: 14, opacity: 0.8 }}>
          <a href="/" style={{ color: "white", textDecoration: "none" }}>Home</a>
          <a href="/planets" style={{ color: "white", textDecoration: "none" }}>Planets</a>
          <a href="/quiz" style={{ color: "white", textDecoration: "none" }}>Quiz</a>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "50px 60px", position: "relative", flexWrap: "wrap", zIndex: 2 }}>
        <div style={{ maxWidth: 520, animation: "fadeUp 0.8s ease" }}>
          <p style={{ color: "#a5b4fc", letterSpacing: 3, fontSize: 12, fontWeight: 700, margin: 0 }}>EXPLORE THE UNIVERSE</p>
          <h1 style={{ fontSize: 68, margin: "12px 0", lineHeight: 1, fontWeight: 900, letterSpacing: -1 }}>COSMO<br />VERSE<span style={{ color: "#818cf8" }}>.</span></h1>
          <p style={{ fontSize: 17, opacity: 0.65, lineHeight: 1.6 }}>Welcome to the world of universe. Discover planets, learn real space facts and test your knowledge.</p>
          <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
            <a href="/planets"><button style={{ padding: "13px 26px", borderRadius: 30, border: "none", background: "white", color: "black", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Explore Planets →</button></a>
            <a href="/quiz"><button style={{ padding: "13px 26px", borderRadius: 30, border: "1px solid rgba(255,255,255,0.25)", background: "rgba(255,255,255,0.08)", color: "white", fontWeight: 600, fontSize: 15, cursor: "pointer", backdropFilter: "blur(10px)" }}>Play Quiz</button></a>
          </div>
          <div style={{ display: "flex", gap: 30, marginTop: 35, fontSize: 13, opacity: 0.7 }}>
            <div><b style={{ fontSize: 18, color: "white" }}>8</b><br />Planets</div>
            <div><b style={{ fontSize: 18, color: "white" }}>100+</b><br />Facts</div>
            <div><b style={{ fontSize: 18, color: "white" }}>3D</b><br />Experience</div>
          </div>
        </div>

        {/* REAL PLANET - 3D premium */}
        <div style={{ position: "relative", width: 380, height: 400, animation: "slowFloat 6s ease-in-out infinite" }}>
          <div style={{ width: 330, height: 330, borderRadius: "50%", position: "relative", background: "radial-gradient(circle at 30% 25%, #ffffff 0%, #e9d5ff 10%, #c084fc 25%, #9333ea 45%, #4c1d95 75%, #1e1b4b 100%)", boxShadow: "inset -30px -30px 60px rgba(0,0,0,0.7), inset 10px 10px 30px rgba(255,255,255,0.5), 0 0 90px rgba(168,85,247,0.7), 0 40px 80px rgba(0,0,0,0.6)", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "20%", left: 0, width: "100%", height: 22, background: "rgba(255,255,255,0.22)", borderRadius: 20, transform: "rotate(-8deg)" }}></div>
            <div style={{ position: "absolute", top: "42%", left: 0, width: "100%", height: 28, background: "rgba(76,29,149,0.35)", borderRadius: 20, transform: "rotate(-8deg)" }}></div>
            <div style={{ position: "absolute", top: "65%", left: 0, width: "100%", height: 18, background: "rgba(255,255,255,0.15)", borderRadius: 20, transform: "rotate(-8deg)" }}></div>
            <div style={{ position: "absolute", top: 35, left: 45, width: 90, height: 60, background: "radial-gradient(ellipse, rgba(255,255,255,0.8), transparent)", borderRadius: "50%", transform: "rotate(-20deg)" }}></div>
          </div>
          <div style={{ position: "absolute", top: "46%", left: "-22%", width: "145%", height: 16, background: "linear-gradient(90deg, transparent, #e9d5ff, #c084fc, #a855f7, transparent)", borderRadius: 20, transform: "rotate(-16deg) rotateX(60deg)", boxShadow: "0 0 30px #c084fc", opacity: 0.95 }}></div>

          {/* Glass card - AB NEECHE, CHIPKA HUA NAHI */}
          <div style={{ position: "absolute", bottom: 0, left: 0, background: "rgba(255,255,255,0.1)", backdropFilter: "blur(15px)", border: "1px solid rgba(255,255,255,0.2)", padding: "12px 16px", borderRadius: 16, fontSize: 13 }}>
            <b>Saturn</b><br /><span style={{ opacity: 0.7 }}>Ringed Giant • 1.2B km away</span>
          </div>
        </div>
      </div>
    </div>
  );
}