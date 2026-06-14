"use client";

import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  return (
    <div>
      {/* HERO */}
      <div
        style={{
          padding: "80px 24px 60px",
          textAlign: "center",
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "var(--accent-glow)",
            border: "1px solid rgba(20,184,166,0.3)",
            color: "var(--accent)",
            fontSize: "12px",
            fontWeight: 500,
            padding: "6px 14px",
            borderRadius: "20px",
            marginBottom: "32px",
          }}
        >
          🇮🇳 Built for Indian metro commuters
        </div>

        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: "20px",
            letterSpacing: "-1px",
          }}
        >
          Predict Tomorrow's{" "}
          <span style={{ color: "var(--accent)" }}>Commute</span> — Tonight.
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "var(--text2)",
            lineHeight: 1.7,
            marginBottom: "40px",
            maxWidth: "500px",
            margin: "0 auto 40px",
          }}
        >
          Stop guessing. CommuteCast uses AI to forecast your travel conditions
          every night so you leave at exactly the right time.
        </p>

        <div
          style={{
            display: "flex",
            gap: "14px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => router.push("/setup")}
            style={{
              background: "var(--primary)",
              color: "#fff",
              border: "none",
              padding: "14px 32px",
              borderRadius: "50px",
              fontSize: "16px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Get Tomorrow's Forecast →
          </button>
          <button
            onClick={() => router.push("/dashboard")}
            style={{
              background: "var(--surface)",
              color: "var(--text)",
              border: "1px solid var(--border2)",
              padding: "14px 24px",
              borderRadius: "50px",
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            View Dashboard
          </button>
        </div>

        {/* STATS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "48px",
            marginTop: "60px",
            paddingTop: "40px",
            borderTop: "1px solid var(--border)",
            flexWrap: "wrap",
          }}
        >
          {[
            { num: "2.4M+", label: "Commuters in Chennai" },
            { num: "47 min", label: "Avg daily delay saved" },
            { num: "91%", label: "Forecast accuracy" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 800,
                  color: "var(--accent)",
                }}
              >
                {s.num}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--text2)",
                  marginTop: "4px",
                }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DIVIDER */}
      <div
        style={{ height: "1px", background: "var(--border)", margin: "0 24px" }}
      />

      {/* PROBLEM */}
      <div
        style={{ padding: "60px 24px", maxWidth: "900px", margin: "0 auto" }}
      >
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--accent)",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          The Problem
        </div>
        <h2
          style={{ fontSize: "28px", fontWeight: 700, marginBottom: "16px" }}
        >
          Your commute is unpredictable.
          <br />
          Your alarm shouldn't be.
        </h2>
        <p style={{ color: "var(--text2)", lineHeight: 1.7 }}>
          Indian metro commuters lose 40–90 minutes daily to unpredictable
          traffic, crowded metro hours, and sudden rain delays. You set the same
          alarm every day, hoping for the best.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "16px",
            marginTop: "32px",
          }}
        >
          {[
            {
              icon: "🌧️",
              title: "Weather surprises",
              desc: "One monsoon shower can triple your travel time. Most apps tell you weather. None tell you how it affects your commute.",
            },
            {
              icon: "📅",
              title: "Day-of-week patterns",
              desc: "Mondays and Fridays are brutal. Mid-week is smooth. But your alarm doesn't know that.",
            },
            {
              icon: "🚌",
              title: "Wrong mode choice",
              desc: "Sometimes Metro is faster. Sometimes Car is. Without data, you're guessing every single day.",
            },
          ].map((f) => (
            <div
              key={f.title}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "24px",
              }}
            >
              <div style={{ fontSize: "28px", marginBottom: "12px" }}>
                {f.icon}
              </div>
              <h3
                style={{
                  fontSize: "15px",
                  fontWeight: 600,
                  marginBottom: "8px",
                }}
              >
                {f.title}
              </h3>
              <p style={{ fontSize: "13px", color: "var(--text2)", lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{ height: "1px", background: "var(--border)", margin: "0 24px" }}
      />

      {/* FEATURES */}
      <div
        style={{ padding: "60px 24px", maxWidth: "900px", margin: "0 auto" }}
      >
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--accent)",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          Features
        </div>
        <h2
          style={{ fontSize: "28px", fontWeight: 700, marginBottom: "32px" }}
        >
          Everything you need to own your commute
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "16px",
          }}
        >
          {[
            {
              icon: "🧠",
              title: "AI Forecast Engine",
              desc: "Predicts tomorrow's score, delay risk, and ideal departure time using weather + traffic patterns.",
            },
            {
              icon: "⏰",
              title: "Smart Alarm",
              desc: "Automatically suggests an adjusted wake-up time based on tomorrow's predicted conditions.",
            },
            {
              icon: "📊",
              title: "Analytics",
              desc: "Weekly trends, delay patterns, and your commute score history — beautifully visualized.",
            },
            {
              icon: "🌿",
              title: "Eco Score",
              desc: "See exactly how much CO₂ you save by choosing Metro or Bike over Car on any given day.",
            },
          ].map((f) => (
            <div
              key={f.title}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "24px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "var(--radius-sm)",
                  background: "var(--accent-glow)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                  marginBottom: "16px",
                }}
              >
                {f.icon}
              </div>
              <h3
                style={{
                  fontSize: "15px",
                  fontWeight: 600,
                  marginBottom: "8px",
                }}
              >
                {f.title}
              </h3>
              <p style={{ fontSize: "13px", color: "var(--text2)", lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{ height: "1px", background: "var(--border)", margin: "0 24px" }}
      />

      {/* TEAM */}
      <div
        style={{
          padding: "60px 24px 80px",
          maxWidth: "900px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--accent)",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            marginBottom: "12px",
          }}
        >
          Team
        </div>
        <h2
          style={{ fontSize: "28px", fontWeight: 700, marginBottom: "8px" }}
        >
          Built by Code Crushers
        </h2>
        <p style={{ color: "var(--text2)", marginBottom: "32px" }}>
          SRM Institute of Science and Technology, Kattankulathur
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          {[
            { name: "Adrija", role: "Frontend + AI Engine", color: "var(--primary)", bg: "var(--primary-glow)" },
            { name: "Shivam Kumar", role: "Backend + Analytics", color: "var(--accent)", bg: "var(--accent-glow)" },
          ].map((m) => (
            <div
              key={m.name}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "24px 32px",
                minWidth: "160px",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  background: m.bg,
                  border: `2px solid ${m.color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                  fontWeight: 700,
                  color: m.color,
                  margin: "0 auto 12px",
                }}
              >
                {m.name[0]}
              </div>
              <div style={{ fontWeight: 600, marginBottom: "4px" }}>{m.name}</div>
              <div style={{ fontSize: "12px", color: "var(--text2)" }}>{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
