"use client";

import { useEffect, useRef } from "react";
import { useStore } from "@/lib/store";

export default function AnalyticsPage() {
  const { history } = useStore();
  const scoreRef = useRef<HTMLCanvasElement>(null);
  const timeRef = useRef<HTMLCanvasElement>(null);
  const delayRef = useRef<HTMLCanvasElement>(null);
  const chartsRef = useRef<any[]>([]);

  const weekScores = [78, 85, 72, 80, 38, 91, 95];
  const weekTimes = [48, 44, 52, 46, 78, 38, 32];
  const weekDelays = [4, 0, 8, 2, 34, 0, 0];
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const barColors = weekScores.map((s) =>
    s >= 80 ? "#22C55E" : s >= 50 ? "#F59E0B" : "#EF4444"
  );

  const avgScore = Math.round(weekScores.reduce((a, b) => a + b, 0) / weekScores.length);
  const avgTime = Math.round(weekTimes.reduce((a, b) => a + b, 0) / weekTimes.length);
  const highDelayDays = weekDelays.filter((d) => d > 10).length;

  useEffect(() => {
    async function drawCharts() {
      const Chart = (await import("chart.js/auto")).default;
      chartsRef.current.forEach((c) => c?.destroy());
      chartsRef.current = [];

      const gridColor = "rgba(148,163,184,0.1)";
      const tickColor = "#94A3B8";
      const tickFont = { size: 12 };

      const baseOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            ticks: { color: tickColor, font: tickFont },
            grid: { display: false },
          },
          y: {
            ticks: { color: tickColor, font: tickFont },
            grid: { color: gridColor },
          },
        },
        animation: { duration: 800 },
      };

      if (scoreRef.current) {
        chartsRef.current.push(
          new Chart(scoreRef.current, {
            type: "bar",
            data: {
              labels,
              datasets: [{
                data: weekScores,
                backgroundColor: barColors,
                borderRadius: 6,
                borderSkipped: false,
              }],
            },
            options: {
              ...baseOptions,
              scales: {
                ...baseOptions.scales,
                y: { ...baseOptions.scales.y, min: 0, max: 100 },
              },
            },
          })
        );
      }

      if (timeRef.current) {
        chartsRef.current.push(
          new Chart(timeRef.current, {
            type: "line",
            data: {
              labels,
              datasets: [{
                data: weekTimes,
                borderColor: "#2563EB",
                backgroundColor: "rgba(37,99,235,0.1)",
                fill: true,
                tension: 0.4,
                pointBackgroundColor: "#2563EB",
                pointRadius: 4,
              }],
            },
            options: baseOptions,
          })
        );
      }

      if (delayRef.current) {
        chartsRef.current.push(
          new Chart(delayRef.current, {
            type: "line",
            data: {
              labels,
              datasets: [{
                data: weekDelays,
                borderColor: "#14B8A6",
                backgroundColor: "rgba(20,184,166,0.1)",
                fill: true,
                tension: 0.4,
                pointBackgroundColor: "#14B8A6",
                pointRadius: 4,
              }],
            },
            options: baseOptions,
          })
        );
      }
    }

    drawCharts();
    return () => chartsRef.current.forEach((c) => c?.destroy());
  }, []);

  const cardStyle = {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "24px",
    marginBottom: "16px",
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px" }}>

      {/* HEADER */}
      <div style={{ marginBottom: "28px" }}>
        <h2 style={{ fontSize: "22px", fontWeight: 700 }}>Commute Analytics</h2>
        <p style={{ fontSize: "13px", color: "var(--text2)", marginTop: "4px" }}>
          Your past week's commute performance
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "14px",
          marginBottom: "16px",
        }}
      >
        {[
          { icon: "📈", label: "Avg score", value: String(avgScore), sub: "Past 7 days" },
          { icon: "⏱️", label: "Avg travel time", value: `${avgTime} min`, sub: "Vs 44 min baseline" },
          { icon: "🌧️", label: "High delay days", value: String(highDelayDays), sub: "Days this week" },
          { icon: "🌿", label: "CO₂ saved", value: "11.4 kg", sub: "By taking Metro" },
        ].map((c) => (
          <div
            key={c.label}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: "20px",
            }}
          >
            <div style={{ fontSize: "22px", marginBottom: "12px" }}>{c.icon}</div>
            <div style={{ fontSize: "12px", color: "var(--text3)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.5px" }}>
              {c.label}
            </div>
            <div style={{ fontSize: "22px", fontWeight: 700, marginTop: "4px" }}>{c.value}</div>
            <div style={{ fontSize: "12px", color: "var(--text2)", marginTop: "4px" }}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* SCORE CHART */}
      <div style={cardStyle}>
        <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--text2)", marginBottom: "20px" }}>
          Weekly Commute Scores
        </h3>
        <div style={{ position: "relative", height: "220px" }}>
          <canvas
            ref={scoreRef}
            role="img"
            aria-label="Bar chart of weekly commute scores"
          />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "12px", fontSize: "12px", color: "var(--text2)" }}>
          {[
            { color: "#22C55E", label: "Good (80+)" },
            { color: "#F59E0B", label: "Moderate (50–79)" },
            { color: "#EF4444", label: "Tough (<50)" },
          ].map((l) => (
            <span key={l.label} style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <span style={{ width: "10px", height: "10px", borderRadius: "2px", background: l.color, display: "inline-block" }} />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      {/* TIME + DELAY CHARTS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
        }}
      >
        <div style={cardStyle}>
          <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--text2)", marginBottom: "20px" }}>
            Daily Travel Time (min)
          </h3>
          <div style={{ position: "relative", height: "200px" }}>
            <canvas
              ref={timeRef}
              role="img"
              aria-label="Line chart of daily travel time in minutes"
            />
          </div>
        </div>
        <div style={cardStyle}>
          <h3 style={{ fontSize: "15px", fontWeight: 600, color: "var(--text2)", marginBottom: "20px" }}>
            Delay Trend (min)
          </h3>
          <div style={{ position: "relative", height: "200px" }}>
            <canvas
              ref={delayRef}
              role="img"
              aria-label="Line chart of daily delay in minutes"
            />
          </div>
        </div>
      </div>

    </div>
  );
}