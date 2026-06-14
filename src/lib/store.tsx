"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import {
  predictCommute,
  weatherFromRainProbability,
  type ForecastResult,
  type WeatherCondition,
} from "./forecast";
import {
  getSetup,
  saveSetup,
  getHistory,
  addHistoryEntry,
  seedHistory,
  type UserSetup,
  type HistoryEntry,
} from "./storage";

function getTargetDay(): { day: number; isLateNight: boolean } {
  const now = new Date();
  const isLateNight = now.getHours() < 5;
  const day = isLateNight ? now.getDay() : (now.getDay() + 1) % 7;
  return { day, isLateNight };
}

async function getWeatherCondition(): Promise<WeatherCondition> {
  try {
    const res = await fetch("/api/weather");
    const data = await res.json();
    const { isLateNight } = getTargetDay();
    const probs: number[] = data?.daily?.precipitation_probability_max ?? [];
    const prob = isLateNight ? (probs[0] ?? 0) : (probs[1] ?? probs[0] ?? 0);
    return weatherFromRainProbability(prob);
  } catch (e) {
    return "cloudy";
  }
}

interface StoreState {
  setup: UserSetup;
  forecast: ForecastResult | null;
  history: HistoryEntry[];
  weather: WeatherCondition;
  isLateNight: boolean;
  updateSetup: (setup: UserSetup) => void;
  generateForecast: () => void;
  refreshForecast: () => void;
}

const Store = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [setup, setSetup] = useState<UserSetup>({
    home: "Tambaram, Chennai",
    office: "T. Nagar, Chennai",
    transport: "metro",
    weather: "cloudy",
    arrivalTime: "07:00",
  });
  const [forecast, setForecast] = useState<ForecastResult | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [weather, setWeather] = useState<WeatherCondition>("cloudy");
  const [isLateNight, setIsLateNight] = useState(false);

  useEffect(() => {
    async function loadForecast() {
      seedHistory();
      const saved = getSetup();
      setSetup(saved);
      setHistory(getHistory());

      const { day, isLateNight } = getTargetDay();
      setIsLateNight(isLateNight);

      const condition = await getWeatherCondition();
      setWeather(condition);

      const f = predictCommute(
        saved.transport,
        condition,
        day,
        saved.arrivalTime
      );
      setForecast(f);
    }

    loadForecast();
  }, []);

  const updateSetup = useCallback((newSetup: UserSetup) => {
    saveSetup(newSetup);
    setSetup(newSetup);
  }, []);

  const generateForecast = useCallback(async () => {
    const saved = getSetup();
    const { day, isLateNight } = getTargetDay();
    setIsLateNight(isLateNight);

    const condition = await getWeatherCondition();
    setWeather(condition);

    const f = predictCommute(
      saved.transport,
      condition,
      day,
      saved.arrivalTime
    );
    setForecast(f);
    addHistoryEntry(saved, f);
    setHistory(getHistory());
  }, []);

  const refreshForecast = useCallback(async () => {
    const saved = getSetup();
    const { day, isLateNight } = getTargetDay();
    setIsLateNight(isLateNight);

    const condition = await getWeatherCondition();
    setWeather(condition);

    const f = predictCommute(
      saved.transport,
      condition,
      day,
      saved.arrivalTime
    );
    setForecast(f);
  }, []);

  return (
    <Store.Provider
      value={{
        setup,
        forecast,
        history,
        weather,
        isLateNight,
        updateSetup,
        generateForecast,
        refreshForecast,
      }}
    >
      {children}
    </Store.Provider>
  );
}

export function useStore() {
  const ctx = useContext(Store);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}