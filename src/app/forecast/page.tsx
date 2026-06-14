"use client";

import { useStore } from "@/lib/store";

export default function ForecastPage() {
  const { setup, forecast } = useStore();

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateStr = tomorrow.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (!forecast) {
    return (
      <div style={{ textAlign: "center", padding: "80px 24px", color: "var(--text2)" }}>
        <div style={{ fontSize: "40px", marginBottom: "16px" }}>🌤️</div>
        <p>No forecast yet.</p>
        <button
          onClick={() => (window.location.href = "/setup")}
          style={{
            marginTop: "20px",
            background: "var(--primary)",
            color: "#fff",
            border: "none",
            padding: "12px 24px",
            borderRadius: "50px",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Set up your commute →
        </button>
      </div>
    );
  }

  const cards = [
    { icon: forecast.weatherIcon, label: "Weather", value: forecast.weatherLabel },
    { icon: "⏱️", label: "Travel time", value: `${forecast.travelTime} min` },
    { icon: "🚦", label: "Expected delay", value: `+${forecast.delay} min` },
    { icon: "📊", label: "Commute score", value: String(forecast.score) },
  ];

  const score = forecast.score;
  const scoreColor =
    score >= 80 ? "var(--green)" : score >= 50 ? "var(--yellow)" : "var(--red)";

  const conditionLabel =
    score >= 80 ? "Good day ahead 🟢" : score >= 50 ? "Moderate day ⚠️" : "Tough day ahead 🔴";

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "0 24px" }}>

      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "20px",
            padding: "6px 14px",
            fontSize: "12px",
            color: "var(--text2)",
            marginBottom: "16px",
          }}
        >
          📅 {dateStr}
        </div>
        <h2 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>
          Tomorrow's Commute Outlook
        </h2>
        <p style={{ fontSize: "13px", color: "var(--text2)" }}>
          {setup.home} → {setup.office}
        </p>
      </div>

      {/* FORECAST CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "14px",
          marginBottom: "24px",
        }}
      >
        {cards.map((c) => (
          <div
            key={c.label}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: "20px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "28px", marginBottom: "10px" }}>{c.icon}</div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--text3)",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: "6px",
              }}
            >
              {c.label}
            </div>
            <div
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: c.label === "Commute score" ? scoreColor : "var(--text)",
              }}
            >
              {c.value}
            </div>
          </div>
        ))}
      </div>

      {/* CONDITION BANNER */}
      <div
        style={{
          background: score >= 80
            ? "rgba(34,197,94,0.08)"
            : score >= 50
            ? "rgba(245,158,11,0.08)"
            : "rgba(239,68,68,0.08)",
          border: `1px solid ${scoreColor}`,
          borderRadius: "var(--radius)",
          padding: "16px 20px",
          marginBottom: "16px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div style={{ fontSize: "22px" }}>
          {score >= 80 ? "✅" : score >= 50 ? "⚠️" : "🔴"}
        </div>
        <div>
          <div style={{ fontSize: "14px", fontWeight: 600, color: scoreColor }}>
            {conditionLabel}
          </div>
          <div style={{ fontSize: "13px", color: "var(--text2)", marginTop: "2px" }}>
            Recommended departure: <strong style={{ color: "var(--text)" }}>{forecast.leaveTime}</strong>
          </div>
        </div>
      </div>

      {/* PLAIN LANGUAGE SUMMARY */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "24px",
          marginBottom: "16px",
        }}
      >
        <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--accent)", marginBottom: "12px" }}>
          📋 Plain language summary
        </h3>
        <p style={{ fontSize: "14px", color: "var(--text2)", lineHeight: 1.7 }}>
          {forecast.summary}
        </p>
      </div>

      {/* TRANSPORT RECOMMENDATION */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "20px",
          display: "flex",
          alignItems: "flex-start",
          gap: "14px",
        }}
      >
        <span style={{ fontSize: "22px", flexShrink: 0 }}>🔄</span>
        <div>
          <h4 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "6px" }}>
            Transport tip
          </h4>
          <p style={{ fontSize: "13px", color: "var(--text2)", lineHeight: 1.6 }}>
            {forecast.altSuggestion}
          </p>
        </div>
      </div>

    </div>
  );
}