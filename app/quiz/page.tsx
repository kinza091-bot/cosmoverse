"use client";
import { useState } from "react";
import Link from "next/link";

const questions = [
  { q: "1. Which planet is known as the Red Planet?", options: ["Venus", "Mars", "Jupiter", "Mercury"], answer: 1 },
  { q: "2. Which is the biggest planet in our Solar System?", options: ["Saturn", "Neptune", "Jupiter", "Earth"], answer: 2 },
  { q: "3. Which planet is closest to the Sun?", options: ["Venus", "Earth", "Mercury", "Mars"], answer: 2 },
  { q: "4. Which planet has beautiful rings around it?", options: ["Mars", "Saturn", "Venus", "Mercury"], answer: 1 },
  { q: "5. Which planet do we live on?", options: ["Mars", "Venus", "Jupiter", "Earth"], answer: 3 },
  { q: "6. Which planet is the hottest planet?", options: ["Mercury", "Venus", "Mars", "Neptune"], answer: 1 },
  { q: "7. How many planets are there in our Solar System?", options: ["7", "8", "9", "10"], answer: 1 },
  { q: "8. Which planet is called the Morning Star?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 0 },
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const handleSelect = (i: number) => {
    if (selected !== null) return;
    setSelected(i);
    if (i === questions[current].answer) setScore(score + 1);
  };

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div style={{ background: "#05060f", color: "white", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "Arial", textAlign: "center" }}>
        <div style={{ maxWidth: 480, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", padding: 32, borderRadius: 24 }}>
          <div style={{ fontSize: 60 }}>{score >= 6 ? "🏆" : score >= 4 ? "🌟" : "🚀"}</div>
          <h1 style={{ fontSize: 32, margin: "10px 0" }}>{score >= 6 ? "You are a Space Genius!" : score >= 4 ? "Great Job!" : "Keep Exploring!"}</h1>
          <p style={{ fontSize: 20, opacity: 0.8 }}>Your Score: <b style={{ color: "#818cf8", fontSize: 28 }}>{score} / 8</b></p>
          <p style={{ opacity: 0.6, fontSize: 14 }}>{score === 8 ? "Perfect! You know everything!" : score >= 6 ? "Almost perfect!" : "Go to Planets page and learn more!"}</p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 22 }}>
            <button onClick={() => { setCurrent(0); setScore(0); setSelected(null); setFinished(false); }} style={{ padding: "12px 20px", borderRadius: 30, border: "none", background: "white", color: "black", fontWeight: 700, cursor: "pointer" }}>Play Again 🔄</button>
            <Link href="/planets"><button style={{ padding: "12px 20px", borderRadius: 30, border: "1px solid rgba(255,255,255,0.3)", background: "transparent", color: "white", fontWeight: 600, cursor: "pointer" }}>Learn Planets →</button></Link>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div style={{ background: "#05060f", color: "white", minHeight: "100vh", padding: "30px 20px", fontFamily: "Arial" }}>
      <Link href="/" style={{ color: "#a5b4fc", textDecoration: "none", fontWeight: 700 }}>← Back to Home</Link>
      <div style={{ maxWidth: 600, margin: "30px auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, opacity: 0.7, marginBottom: 10 }}>
          <span>Question {current + 1} / 8</span><span>Score: {score}</span>
        </div>
        <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 10, overflow: "hidden", marginBottom: 24 }}>
          <div style={{ width: `${((current + 1) / 8) * 100}%`, height: "100%", background: "#818cf8", transition: "0.3s" }}></div>
        </div>

        <h1 style={{ fontSize: 28, lineHeight: 1.3 }}>{q.q}</h1>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 22 }}>
          {q.options.map((opt, i) => {
            let bg = "rgba(255,255,255,0.07)";
            let border = "1px solid rgba(255,255,255,0.15)";
            if (selected !== null) {
              if (i === q.answer) { bg = "#22c55e"; border = "1px solid #22c55e"; }
              else if (i === selected) { bg = "#ef4444"; border = "1px solid #ef4444"; }
            }
            return <button key={i} onClick={() => handleSelect(i)} style={{ background: bg, border, color: "white", padding: "16px 18px", borderRadius: 16, fontSize: 16, textAlign: "left", cursor: "pointer", fontWeight: 600 }}>{opt} {selected !== null && i === q.answer ? " ✓" : selected === i ? " ✗" : ""}</button>
          })}
        </div>

        {selected !== null && <button onClick={handleNext} style={{ marginTop: 20, width: "100%", padding: "14px", borderRadius: 30, border: "none", background: "white", color: "black", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>{current + 1 === 8 ? "See Result 🏆" : "Next Question →"}</button>}
      </div>
    </div>
  );
}