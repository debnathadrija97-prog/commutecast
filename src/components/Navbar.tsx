"use client";

import { usePathname, useRouter } from "next/navigation";

const tabs = [
  { label: "Home", path: "/" },
  { label: "Setup", path: "/setup" },
  { label: "Dashboard", path: "/dashboard" },
  { label: "Alarm", path: "/alarm" },
  { label: "Forecast", path: "/forecast" },
  { label: "Analytics", path: "/analytics" },
  { label: "History", path: "/history" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav
      style={{
        background: "rgba(15,23,42,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 24px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
        flexWrap: "wrap",
        gap: "8px",
      }}
    >
      <div
        onClick={() => router.push("/")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "18px",
          fontWeight: 700,
          color: "var(--text)",
          cursor: "pointer",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: "8px",
            height: "8px",
            background: "var(--accent)",
            borderRadius: "50%",
            animation: "pulse 2s infinite",
          }}
        />
        Commute<span style={{ color: "var(--accent)" }}>Cast</span>
      </div>

      <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
        {tabs.map((tab) => {
          const active = pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => router.push(tab.path)}
              style={{
                background: active ? "var(--accent-glow)" : "none",
                border: "none",
                color: active ? "var(--accent)" : "var(--text2)",
                fontSize: "13px",
                padding: "6px 12px",
                borderRadius: "var(--radius-sm)",
                cursor: "pointer",
                transition: "all 0.2s",
                fontWeight: active ? 600 : 400,
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </nav>
  );
}