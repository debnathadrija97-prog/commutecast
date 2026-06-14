import type { TransportMode, WeatherCondition, ForecastResult } from "./forecast";

export interface UserSetup {
  home: string;
  office: string;
  transport: TransportMode;
  weather: WeatherCondition;
  arrivalTime: string;
}

export interface HistoryEntry {
  id: string;
  date: string;
  score: number;
  travelTime: number;
  delay: number;
  delayRisk: "Low" | "Medium" | "High";
  leaveTime: string;
  weather: WeatherCondition;
  transport: TransportMode;
}

const SETUP_KEY = "commutecast_setup";
const HISTORY_KEY = "commutecast_history";

const defaultSetup: UserSetup = {
  home: "Tambaram, Chennai",
  office: "T. Nagar, Chennai",
  transport: "metro",
  weather: "cloudy",
  arrivalTime: "07:00",
};

export function getSetup(): UserSetup {
  try {
    const raw = localStorage.getItem(SETUP_KEY);
    if (raw) return { ...defaultSetup, ...JSON.parse(raw) };
  } catch (e) {}
  return defaultSetup;
}

export function saveSetup(setup: UserSetup): void {
  try {
    localStorage.setItem(SETUP_KEY, JSON.stringify(setup));
  } catch (e) {}
}

export function getHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function addHistoryEntry(
  setup: UserSetup,
  forecast: ForecastResult
): void {
  try {
    const history = getHistory();
    const entry: HistoryEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      score: forecast.score,
      travelTime: forecast.travelTime,
      delay: forecast.delay,
      delayRisk: forecast.delayRisk,
      leaveTime: forecast.leaveTime,
      weather: setup.weather,
      transport: setup.transport,
    };
    history.unshift(entry);
    if (history.length > 30) history.pop();
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (e) {}
}

export function seedHistory(): void {
  try {
    const existing = getHistory();
    if (existing.length > 0) return;
    const seed: Omit<HistoryEntry, "id">[] = [
      { date: daysAgo(1), score: 82, travelTime: 46, delay: 2, delayRisk: "Low", leaveTime: "7:00 AM", weather: "sunny", transport: "metro" },
      { date: daysAgo(2), score: 38, travelTime: 78, delay: 34, delayRisk: "High", leaveTime: "6:35 AM", weather: "rainy", transport: "car" },
      { date: daysAgo(3), score: 70, travelTime: 52, delay: 8, delayRisk: "Medium", leaveTime: "7:10 AM", weather: "cloudy", transport: "metro" },
      { date: daysAgo(4), score: 91, travelTime: 40, delay: 0, delayRisk: "Low", leaveTime: "7:00 AM", weather: "sunny", transport: "metro" },
      { date: daysAgo(5), score: 55, travelTime: 58, delay: 10, delayRisk: "Medium", leaveTime: "6:50 AM", weather: "cloudy", transport: "bus" },
    ];
    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(seed.map((s, i) => ({ ...s, id: String(i + 1) })))
    );
  } catch (e) {}
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}