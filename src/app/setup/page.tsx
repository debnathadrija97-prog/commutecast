"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import type { TransportMode } from "@/lib/forecast";

const chennaiAreas = [
  // South Chennai
  "Tambaram", "Chromepet", "Pallavaram", "Perungalathur", "Vandalur",
  "Guduvanchery", "Kattankulathur", "Chengalpattu", "Maraimalai Nagar",
  "Singaperumalkoil", "Urapakkam", "Mudichur", "Sembakkam", "Chitlapakkam",
  "East Tambaram", "Perungudi", "Taramani", "Sholinganallur", "Thoraipakkam",
  "Pallikaranai", "Medavakkam", "Madipakkam", "Nanganallur", "Alandur",
  "Meenambakkam", "St. Thomas Mount", "Kelambakkam", "Siruseri", "Padur",
  "Navalur", "Karapakkam", "Ottiyambakkam", "Palavakkam", "Injambakkam",
  // Central Chennai
  "T. Nagar", "Nungambakkam", "Egmore", "Park Town", "Chennai Central",
  "Mylapore", "Saidapet", "Guindy", "Ashok Nagar", "K.K. Nagar",
  "Vadapalani", "Kodambakkam", "Virugambakkam", "Kilpauk", "Aminjikarai",
  "Chetpet", "Choolaimedu", "Nesapakkam", "West Mambalam", "Kotturpuram",
  // North Chennai
  "Perambur", "Villivakkam", "Kolathur", "Madhavaram", "Manali",
  "Kathivakkam", "Ennore", "Tiruvottiyur", "Wimco Nagar", "Tondiarpet",
  "Washermanpet", "Royapuram", "George Town", "Mannadi", "Minjur",
  "Tiruninravur", "Veppampattu", "Pattabiram",
  // West Chennai
  "Ambattur", "Avadi", "Poonamallee", "Porur", "Maduravoyal", "Koyambedu",
  "Anna Nagar", "Mogappair", "Nerkundram", "Alapakkam", "Ramapuram",
  "Valasaravakkam", "Alwarthirunagar", "Mugalivakkam", "Manapakkam",
  "Kovur", "Nazarethpet", "Senneerkuppam", "Arumbakkam", "Shenoy Nagar",
  // East / ECR / OMR
  "Adyar", "Velachery", "Besant Nagar", "Thiruvanmiyur", "ECR", "OMR",
  // Nearby towns
  "Thiruvallur", "Sriperumbudur", "Ponneri", "Gummidipoondi",
  "Uthiramerur", "Madurantakam",
].sort();

const transports: { mode: TransportMode; icon: string; label: string }[] = [
  { mode: "metro", icon: "🚇", label: "Metro" },
  { mode: "bus", icon: "🚌", label: "Bus" },
  { mode: "car", icon: "🚗", label: "Car" },
  { mode: "bike", icon: "🏍️", label: "Bike" },
];

const weatherLabels: Record<string, string> = {
  sunny: "Sunny ☀️",
  cloudy: "Cloudy ⛅",
  rainy: "Rainy 🌧️",
  storm: "Storm ⛈️",
};

export default function SetupPage() {
  const { setup, updateSetup, generateForecast } = useStore();
  const router = useRouter();

  const [home, setHome] = useState(setup.home.replace(", Chennai", ""));
  const [office, setOffice] = useState(setup.office.replace(", Chennai", ""));
  const [customHome, setCustomHome] = useState("");
  const [customOffice, setCustomOffice] = useState("");
  const [transport, setTransport] = useState<TransportMode>(setup.transport);
  const [arrivalTime, setArrivalTime] = useState(setup.arrivalTime);

  const finalHome = home === "Other" ? customHome : home;
  const finalOffice = office === "Other" ? customOffice : office;
  const canSubmit = finalHome.trim() !== "" && finalOffice.trim() !== "";

  function handleSubmit() {
    if (!canSubmit) return;
    updateSetup({
      home: `${finalHome}, Chennai`,
      office: `${finalOffice}, Chennai`,
      transport,
      weather: "cloudy",
      arrivalTime: arrivalTime,
    });
    generateForecast();
    router.push("/dashboard");
  }

  const inputStyle = {
    width: "100%",
    background: "var(--surface)",
    border: "1px solid var(--border2)",
    borderRadius: "var(--radius-sm)",
    padding: "12px 16px",
    color: "var(--text)",
    fontSize: "14px",
    outline: "none",
  };

  const selectStyle = {
    ...inputStyle,
    cursor: "pointer",
    appearance: "none" as const,
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2394A3B8' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 14px center",
    paddingRight: "36px",
  };

  const labelStyle = {
    fontSize: "13px",
    fontWeight: 500,
    color: "var(--text2)",
    marginBottom: "8px",
    display: "block",
  } as const;

  return (
    <div style={{ maxWidth: "560px", margin: "40px auto", padding: "0 24px" }}>

      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 style={{ fontSize: "26px", fontWeight: 700, marginBottom: "8px" }}>
          Set up your commute
        </h2>
        <p style={{ color: "var(--text2)", fontSize: "14px" }}>
          Weather is fetched automatically for Chennai
        </p>
      </div>

      {/* LIVE WEATHER BADGE */}
      <div
        style={{
          background: "var(--accent-glow)",
          border: "1px solid rgba(20,184,166,0.3)",
          borderRadius: "var(--radius)",
          padding: "14px 20px",
          marginBottom: "28px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <span style={{ fontSize: "22px" }}>
          {weatherLabels[setup.weather]?.split(" ")[1] ?? "⛅"}
        </span>
        <div>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--accent)" }}>
            Live weather detected
          </div>
          <div style={{ fontSize: "12px", color: "var(--text2)", marginTop: "2px" }}>
            Tomorrow's forecast:{" "}
            <strong style={{ color: "var(--text)" }}>
              {weatherLabels[setup.weather] ?? "Cloudy ⛅"}
            </strong>
          </div>
        </div>
        <div
          style={{
            marginLeft: "auto",
            width: "8px",
            height: "8px",
            background: "var(--accent)",
            borderRadius: "50%",
            animation: "pulse 2s infinite",
          }}
        />
      </div>

      {/* HOME */}
      <div style={{ marginBottom: "20px" }}>
        <label style={labelStyle}>📍 Home location</label>
        <select
          style={selectStyle}
          value={home}
          onChange={(e) => setHome(e.target.value)}
        >
          <option value="" disabled>Select your area</option>
          {chennaiAreas.map((area) => (
            <option key={area} value={area}>
              {area}, Chennai
            </option>
          ))}
          <option value="Other">Other (type below)</option>
        </select>
        {home === "Other" && (
          <input
            style={{ ...inputStyle, marginTop: "8px" }}
            value={customHome}
            onChange={(e) => setCustomHome(e.target.value)}
            placeholder="Type your area name"
          />
        )}
      </div>

      {/* OFFICE */}
      <div style={{ marginBottom: "20px" }}>
        <label style={labelStyle}>🏢 Office location</label>
        <select
          style={selectStyle}
          value={office}
          onChange={(e) => setOffice(e.target.value)}
        >
          <option value="" disabled>Select your area</option>
          {chennaiAreas.map((area) => (
            <option key={area} value={area}>
              {area}, Chennai
            </option>
          ))}
          <option value="Other">Other (type below)</option>
        </select>
        {office === "Other" && (
          <input
            style={{ ...inputStyle, marginTop: "8px" }}
            value={customOffice}
            onChange={(e) => setCustomOffice(e.target.value)}
            placeholder="Type your area name"
          />
        )}
      </div>

      {/* TRANSPORT */}
      <div style={{ marginBottom: "20px" }}>
        <label style={labelStyle}>🚀 Preferred transport</label>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "10px",
          }}
        >
          {transports.map((t) => (
            <div
              key={t.mode}
              onClick={() => setTransport(t.mode)}
              style={{
                background: transport === t.mode ? "var(--primary-glow)" : "var(--surface)",
                border: `1px solid ${transport === t.mode ? "var(--primary)" : "var(--border2)"}`,
                borderRadius: "var(--radius-sm)",
                padding: "16px 8px",
                textAlign: "center",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <span style={{ fontSize: "24px", display: "block", marginBottom: "6px" }}>
                {t.icon}
              </span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  color: transport === t.mode ? "var(--primary)" : "var(--text2)",
                }}
              >
                {t.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* TIME */}
      <div style={{ marginBottom: "32px" }}>
        <label style={labelStyle}>⏰ Arrival time</label>
        <input
          style={inputStyle}
          type="time"
          value={arrivalTime}
          onChange={(e) => setArrivalTime(e.target.value)}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={!canSubmit}
        style={{
          width: "100%",
          background: canSubmit ? "var(--primary)" : "var(--surface)",
          color: canSubmit ? "#fff" : "var(--text3)",
          border: "none",
          padding: "14px",
          borderRadius: "var(--radius-sm)",
          fontSize: "15px",
          fontWeight: 600,
          cursor: canSubmit ? "pointer" : "not-allowed",
          transition: "all 0.2s",
        }}
      >
        Generate Forecast →
      </button>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        select option {
          background: #1E293B;
          color: #F1F5F9;
        }
      `}</style>
    </div>
  );
}