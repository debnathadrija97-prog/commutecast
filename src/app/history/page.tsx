"use client";

import { useStore } from "@/lib/store";

const transportIcons: Record<string, string> = {
  metro: "🚇",
  bus: "🚌",
  car: "🚗",
  bike: "🏍️",
};

const weatherLabels: Record<string, string> = {
  sunny: "Sunny ☀️",
  cloudy: "Cloudy ⛅",
  rainy: "Rainy 🌧️",
  storm: "Storm ⛈️",
};

export default function HistoryPage() {
  const { history } = useStore();

  if (history.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 24px",
          color: "var(--text2)",
        }}
      >
        <div style={{ fontSize: "40px", marginBottom: "16px" }}>📋</div>
        <p>No history yet. Generate your first forecast to start tracking.</p>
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

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "24px" }}>

      <div style={{ marginBottom: "28px" }}>
        <h2 style={{ fontSize: "22px", fontWeight: 700 }}>Commute History</h2>
        <p style={{ fontSize: "13px", color: "var(--text2)", marginTop: "4px" }}>
          Your recent forecast log — {history.length} entries
        </p>
      </div>

      {history.map((entry) => {
        const date = new Date(entry.date);
        const dayNum = date.getDate();
        const month = date.toLocaleDateString("en-IN", { month: "short" });
        const weekday = date.toLocaleDateString("en-IN", { weekday: "short" });
        const score = entry.score;
        const scoreColor =
          score >= 80
            ? "var(--green)"
            : score >= 50
            ? "var(--yellow)"
            : "var(--red)";
        const scoreBg =
          score >= 80
            ? "rgba(34,197,94,0.15)"
            : score >= 50
            ? "rgba(245,158,11,0.15)"
            : "rgba(239,68,68,0.15)";

        return (
          <div
            key={entry.id}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: "20px",
              marginBottom: "12px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            {/* DATE */}
            <div style={{ minWidth: "60px", textAlign: "center", flexShrink: 0 }}>
              <div style={{ fontSize: "22px", fontWeight: 800 }}>{dayNum}</div>
              <div style={{ fontSize: "11px", color: "var(--text2)" }}>{month}</div>
              <div style={{ fontSize: "11px", color: "var(--text3)" }}>{weekday}</div>
            </div>

            {/* DIVIDER */}
            <div
              style={{
                width: "1px",
                height: "48px",
                background: "var(--border)",
                flexShrink: 0,
              }}
            />

            {/* SCORE */}
            <div style={{ flexShrink: 0 }}>
              <div style={{ fontSize: "11px", color: "var(--text3)", marginBottom: "4px" }}>
                Score
              </div>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "4px 12px",
                  borderRadius: "20px",
                  fontSize: "15px",
                  fontWeight: 700,
                  background: scoreBg,
                  color: scoreColor,
                }}
              >
                {score}
              </span>
            </div>

            {/* DETAILS */}
            <div
              style={{
                flex: 1,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))",
                gap: "12px",
              }}
            >
              {[
                { label: "Travel time", value: `${entry.travelTime} min` },
                { label: "Delay risk", value: entry.delayRisk },
                { label: "Leave by", value: entry.leaveTime },
              ].map((d) => (
                <div key={d.label}>
                  <div style={{ fontSize: "11px", color: "var(--text3)", marginBottom: "3px" }}>
                    {d.label}
                  </div>
                  <div style={{ fontSize: "14px", fontWeight: 600 }}>{d.value}</div>
                </div>
              ))}
            </div>

            {/* TRANSPORT + WEATHER */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: "22px" }}>
                {transportIcons[entry.transport] ?? "🚇"}
              </span>
              <span style={{ fontSize: "14px" }}>
                {weatherLabels[entry.weather]?.split(" ")[1] ?? "⛅"}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}