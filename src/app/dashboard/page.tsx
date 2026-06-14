"use client";

import { useEffect, useRef } from "react";
import { useStore } from "@/lib/store";

export default function DashboardPage() {
  const { setup, forecast, refreshForecast, isLateNight } = useStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);

  const now = new Date();
  const targetDate = new Date();
  if (!isLateNight) targetDate.setDate(now.getDate() + 1);

  const targetDayName = targetDate.toLocaleDateString("en-US", {
    weekday: "long",
  });

  const transLabels: Record<string, string> = {
    metro: "Metro 🚇",
    bus: "Bus 🚌",
    car: "Car 🚗",
    bike: "Bike 🏍️",
  };

  useEffect(() => {
    if (!forecast || !canvasRef.current) return;
    const score = forecast.score;
    const scoreColor =
      score >= 80 ? "#22C55E" : score >= 50 ? "#F59E0B" : "#EF4444";

    async function drawChart() {
      const Chart = (await import("chart.js/auto")).default;
      if (chartRef.current) chartRef.current.destroy();
      chartRef.current = new Chart(canvasRef.current!, {
        type: "doughnut",
        data: {
          datasets: [{
            data: [score, 100 - score],
            backgroundColor: [scoreColor, "#1E293B"],
            borderWidth: 0,
            borderRadius: 4,
          }],
        },
        options: {
          responsive: false,
          cutout: "72%",
          plugins: {
            legend: { display: false },
            tooltip: { enabled: false },
          },
          animation: { duration: 800 },
        },
      });
    }
    drawChart();
  }, [forecast]);

  if (!forecast) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 24px",
          color: "var(--text2)",
        }}
      >
        <div style={{ fontSize: "40px", marginBottom: "16px" }}>🔮</div>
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

  const score = forecast.score;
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
  const scoreTitle =
    score >= 80
      ? "Smooth commute ahead"
      : score >= 50
      ? "Moderate conditions ahead"
      : "Tough commute day";
  const badgeText =
    score >= 80
      ? "✅ Low delay risk"
      : score >= 50
      ? "⚠️ Moderate delay risk"
      : "🔴 High delay risk";

  const cardStyle = {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "20px",
  };

  return (
    <div style={{ padding: "24px", maxWidth: "900px", margin: "0 auto" }}>

      {/* HEADER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "28px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div>
          <h2 style={{ fontSize: "22px", fontWeight: 700 }}>
            {targetDayName}'s Commute Forecast
          </h2>
          <p style={{ fontSize: "13px", color: "var(--text2)", marginTop: "2px" }}>
            {setup.home} → {setup.office} · {transLabels[setup.transport]}
            {isLateNight && (
              <span
                style={{
                  marginLeft: "8px",
                  background: "rgba(245,158,11,0.15)",
                  color: "var(--yellow)",
                  fontSize: "11px",
                  fontWeight: 600,
                  padding: "2px 8px",
                  borderRadius: "10px",
                }}
              >
                🌙 late night mode
              </span>
            )}
          </p>
        </div>
        <button
          onClick={refreshForecast}
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border2)",
            color: "var(--text2)",
            padding: "8px 16px",
            borderRadius: "20px",
            fontSize: "13px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          🔄 Refresh Live Forecast
        </button>
      </div>

      {/* LATE NIGHT BANNER */}
      {isLateNight && (
        <div
          style={{
            background: "rgba(245,158,11,0.08)",
            border: "1px solid rgba(245,158,11,0.3)",
            borderRadius: "var(--radius)",
            padding: "14px 20px",
            marginBottom: "16px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "20px" }}>🌙</span>
          <p style={{ fontSize: "13px", color: "var(--text2)" }}>
            It's past midnight — showing{" "}
            <strong style={{ color: "var(--yellow)" }}>today's</strong> commute
            forecast. Forecast will switch to tomorrow after 5 AM.
          </p>
        </div>
      )}

      {/* SCORE CARD */}
      <div
        style={{
          ...cardStyle,
          display: "flex",
          alignItems: "center",
          gap: "28px",
          flexWrap: "wrap",
          marginBottom: "16px",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100px",
            height: "100px",
            flexShrink: 0,
          }}
        >
          <canvas ref={canvasRef} width={100} height={100} />
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "26px", fontWeight: 800, color: scoreColor }}>
              {score}
            </div>
            <div style={{ fontSize: "10px", color: "var(--text2)" }}>/ 100</div>
          </div>
        </div>
        <div>
          <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "6px" }}>
            {scoreTitle}
          </h3>
          <p style={{ fontSize: "13px", color: "var(--text2)", lineHeight: 1.6 }}>
            {forecast.insight}
          </p>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 10px",
              borderRadius: "20px",
              fontSize: "12px",
              fontWeight: 600,
              marginTop: "10px",
              background: scoreBg,
              color: scoreColor,
            }}
          >
            {badgeText}
          </span>
        </div>
      </div>

      {/* METRIC CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "14px",
          marginBottom: "16px",
        }}
      >
        {[
          {
            icon: "⏱️",
            label: "Travel time",
            value: `${forecast.travelTime} min`,
            sub: `Normally ${forecast.travelTime - forecast.delay} min`,
          },
          {
            icon: "🚦",
            label: "Delay risk",
            value: forecast.delayRisk,
            sub: `+${forecast.delay} min expected`,
          },
          {
            icon: "🎯",
            label: "Leave by",
            value: forecast.leaveTime,
            sub:
              forecast.extraMins > 0
                ? `${forecast.extraMins} min earlier than usual`
                : "Normal departure time",
          },
          {
            icon: "🌤️",
            label: "Weather Forecast",
            value: forecast.weatherLabel,
            sub: `${targetDayName} morning`,
          },
        ].map((c) => (
          <div key={c.label} style={cardStyle}>
            <div style={{ fontSize: "22px", marginBottom: "12px" }}>{c.icon}</div>
            <div
              style={{
                fontSize: "12px",
                color: "var(--text3)",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              {c.label}
            </div>
            <div style={{ fontSize: "22px", fontWeight: 700, marginTop: "4px" }}>
              {c.value}
            </div>
            <div style={{ fontSize: "12px", color: "var(--text2)", marginTop: "4px" }}>
              {c.sub}
            </div>
          </div>
        ))}
      </div>

      {/* AI INSIGHT */}
      <div
        style={{
          background: "rgba(37,99,235,0.08)",
          border: "1px solid rgba(37,99,235,0.3)",
          borderRadius: "var(--radius)",
          padding: "20px",
          marginBottom: "16px",
          display: "flex",
          alignItems: "flex-start",
          gap: "14px",
        }}
      >
        <span style={{ fontSize: "22px", flexShrink: 0 }}>🧠</span>
        <div>
          <h4
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--primary)",
              marginBottom: "4px",
            }}
          >
            AI Insight
          </h4>
          <p style={{ fontSize: "13px", color: "var(--text2)", lineHeight: 1.6 }}>
            {forecast.insight}
          </p>
        </div>
      </div>

      {/* ECO CARD */}
      <div
        style={{
          background: "rgba(34,197,94,0.08)",
          border: "1px solid rgba(34,197,94,0.2)",
          borderRadius: "var(--radius)",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "16px",
        }}
      >
        <span style={{ fontSize: "24px" }}>🌿</span>
        <p style={{ fontSize: "13px", color: "var(--text2)" }}>
          {forecast.ecoSaving > 0 ? (
            <>
              <strong style={{ color: "var(--green)" }}>
                Taking {setup.transport} saves {forecast.ecoSaving}kg CO₂
              </strong>{" "}
              compared to driving. That's 483g per km avoided on this route.
            </>
          ) : (
            <>
              Car emits{" "}
              <strong style={{ color: "var(--yellow)" }}>2.1kg CO₂</strong> on
              this route. Consider Metro to reduce your footprint.
            </>
          )}
        </p>
      </div>

      {/* ALTERNATIVE */}
      <div
        style={{
          background: "var(--surface2)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
        }}
      >
        <span style={{ fontSize: "22px" }}>🔄</span>
        <p style={{ fontSize: "13px", color: "var(--text2)" }}>
          <strong style={{ color: "var(--accent)" }}>
            {forecast.altSuggestion}
          </strong>
        </p>
      </div>

    </div>
  );
}