"use client";
import { useState } from "react";

const questions = [
  { q: "Which is the biggest planet?", options: ["Mars", "Earth", "Jupiter", "Neptune"], answer: "Jupiter" },
  { q: "Which planet is called the Red Planet?", options: ["Venus", "Mars", "Saturn", "Mercury"], answer: "Mars" },
  { q: "Which planet do we live on?", options: ["Mars", "Jupiter", "Earth", "Venus"], answer: "Earth" },
  { q: "Which is the coldest planet?", options: ["Neptune", "Mars", "Jupiter", "Saturn"], answer: "Neptune" },
  { q: "Which planet is closest to the Sun?", options: ["Venus", "Earth", "Mercury", "Mars"], answer: "Mercury" },
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const handlePick = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === questions[current].answer) setScore(score + 1);
  };

  const next = () => {
    if (current + 1 >= questions.length) setFinished(true);
    else { setCurrent(current + 1); setPicked(null); }
  };

  const restart = () => { setCurrent(0); setScore(0); setPicked(null); setFinished(false); };

  if (finished) {
    return (
      <div style={{ minHeight: "100vh", background: "#020617", color: "white", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, textAlign: "center", fontFamily: "sans-serif" }}>
        <h1 style={{ fontSize: 60 }}>🎉</h1>
        <h1>Quiz Finished!</h1>
        <h2 style={{ color: "#a78bfa", fontSize: 30 }}>Your Score: {score} / {questions.length}</h2>
        <p style={{ fontSize: 18, color: "#cbd5e1" }}>{score >= 4 ? "WOW! You are a Space Star! 🌟" : score >= 2 ? "Good! Try one more time! 🚀" : "No problem! Try again! 💪"}</p>
        <button onClick={restart} style={{ padding: "12px 30px", background: "#7c3aed", color: "white", border: "none", borderRadius: 20, fontSize: 18, cursor: "pointer", marginTop: 10 }}>Play Again 🔄</button>
        <a href="/" style={{ color: "#a78bfa", marginTop: 20 }}>← Back to Home</a>
      </div>
    );
  }

  const question = questions[current];

  return (
    <div style={{ minHeight: "100vh", background: "#020617", color: "white", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "sans-serif" }}>
      <a href="/" style={{ color: "#a78bfa", alignSelf: "flex-start" }}>← Back to Home</a>
      <p style={{ color: "#a78bfa", fontWeight: "bold" }}>Question {current + 1} / {questions.length} | Score: {score}</p>
      <div style={{ background: "#1e293b", padding: 35, borderRadius: 25, width: "100%", maxWidth: 550, textAlign: "center", border: "1px solid #334155" }}>
        <h2 style={{ fontSize: 26 }}>{question.q}</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 25 }}>
          {question.options.map((opt) => {
            let bg = "#334155";
            if (picked) {
              if (opt === question.answer) bg = "#16a34a";
              else if (opt === picked) bg = "#dc2626";
            }
            return (
              <button key={opt} onClick={() => handlePick(opt)} style={{ padding: 14, background: bg, color: "white", border: "none", borderRadius: 15, fontSize: 18, cursor: "pointer", fontWeight: "bold" }}>{opt}</button>
            );
          })}
        </div>
        {picked && <button onClick={next} style={{ marginTop: 20, padding: "12px 30px", background: "#7c3aed", color: "white", border: "none", borderRadius: 20, fontSize: 16, cursor: "pointer", fontWeight: "bold" }}>{current + 1 === questions.length ? "See Result →" : "Next →"}</button>}
      </div>
    </div>
  );
}