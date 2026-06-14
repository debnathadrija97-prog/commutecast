"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";

export default function AlarmPage() {
  const { setup, forecast } = useStore();
  const [saved, setSaved] = useState(false);

  const [h, m] = (setup.arrivalTime || "07:00").split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  const arrivalAlarm = `${h12}:${m.toString().padStart(2, "0")} ${ampm}`;

  const reasons: Record<string, string> = {
    sunny: "Clear skies and light traffic today — no adjustment needed. Your normal alarm works fine.",
    cloudy: `Overcast with possible showers. ${forecast && forecast.extraMins > 0 ? `Leave ${forecast.extraMins} min earlier to buffer for any delays.` : "Normal departure should be fine."}`,
    rainy: `Rain expected throughout the morning. Leave ${forecast?.extraMins ?? 20} minutes earlier — wet roads and metro crowding will add significant time.`,
    storm: `Storm conditions forecast. Leave ${forecast?.extraMins ?? 30}+ minutes earlier. Storm-level disruption on all routes — Metro only viable option.`,
  };

  const extraMins = forecast?.extraMins ?? 0;
  const reasonText = reasons[setup.weather] ?? reasons.cloudy;

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const clockStyle = {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "20px",
    padding: "40px",
    textAlign: "center" as const,
    marginBottom: "24px",
  };

  return (
    <div style={{ maxWidth: "560px", margin: "40px auto", padding: "0 24px" }}>

      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "8px" }}>
          Smart Alarm
        </h2>
        <p style={{ color: "var(--text2)", fontSize: "14px" }}>
          CommuteCast adjusts your alarm based on tomorrow's forecast
        </p>
      </div>

      {/* NORMAL ALARM */}
      <div style={clockStyle}>
        <div style={{ fontSize: "12px", color: "var(--text3)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
          Your normal alarm
        </div>
        <div style={{ fontSize: "56px", fontWeight: 800, letterSpacing: "-2px", color: "var(--text)", fontFeatureSettings: "'tnum'" }}>
          {arrivalAlarm}
        </div>
      </div>

      {/* ARROW */}
      <div style={{ textAlign: "center", fontSize: "24px", color: "var(--text3)", margin: "16px 0" }}>
        ↓ CommuteCast suggests
      </div>

      {/* SUGGESTED ALARM */}
      <div style={{ ...clockStyle, borderColor: "var(--accent)" }}>
        <div style={{ fontSize: "12px", color: "var(--accent)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
          Recommended alarm
        </div>
        <div style={{ fontSize: "56px", fontWeight: 800, letterSpacing: "-2px", color: "var(--accent)", fontFeatureSettings: "'tnum'" }}>
          {forecast?.leaveTime ?? arrivalAlarm}
        </div>
      </div>

      {/* REASON */}
      <div style={{ background: "var(--surface)", borderLeft: "3px solid var(--yellow)", borderRadius: "0 var(--radius-sm) var(--radius-sm) 0", padding: "16px 20px", marginTop: "20px" }}>
        <p style={{ fontSize: "14px", color: "var(--text2)", lineHeight: 1.6 }}>
          <strong style={{ color: "var(--text)" }}>
            Why {extraMins > 0 ? `${extraMins} minutes earlier?` : "same time?"}
          </strong>{" "}
          {reasonText}
        </p>
      </div>

      {/* SAVE BUTTON */}
      <button
        onClick={handleSave}
        style={{
          width: "100%",
          background: saved ? "var(--green)" : "var(--primary)",
          color: "#fff",
          border: "none",
          padding: "14px",
          borderRadius: "50px",
          fontSize: "15px",
          fontWeight: 600,
          cursor: "pointer",
          marginTop: "20px",
          transition: "background 0.3s",
        }}
      >
        {saved ? "✅ Alarm saved!" : `Set alarm for ${forecast?.leaveTime ?? arrivalAlarm} →`}
      </button>

      {/* COMMUTE TIPS */}
      <div style={{ marginTop: "32px" }}>
        <h3 style={{ fontSize: "14px", fontWeight: 600, color: "var(--text2)", marginBottom: "12px" }}>
          Tomorrow's checklist
        </h3>
        {[
          setup.weather === "rainy" || setup.weather === "storm" ? "☂️ Carry an umbrella" : "☀️ No umbrella needed",
          setup.transport === "metro" ? "🚇 Check metro timings the night before" : "🚗 Plan alternate routes",
          extraMins > 0 ? `⏰ Wake up ${extraMins} min earlier than usual` : "😴 Normal wake-up time is fine",
          "📱 Keep CommuteCast open for live updates",
        ].map((tip) => (
          <div
            key={tip}
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              padding: "12px 16px",
              marginBottom: "8px",
              fontSize: "13px",
              color: "var(--text2)",
            }}
          >
            {tip}
          </div>
        ))}
      </div>

    </div>
  );
}