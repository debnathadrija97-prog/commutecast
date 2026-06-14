export type TransportMode = "metro" | "bus" | "car" | "bike";
export type WeatherCondition = "sunny" | "cloudy" | "rainy" | "storm";

export interface ForecastResult {
  score: number;
  travelTime: number;
  delay: number;
  delayRisk: "Low" | "Medium" | "High";
  leaveTime: string;
  extraMins: number;
  weatherLabel: string;
  weatherIcon: string;
  insight: string;
  ecoSaving: number;
  altSuggestion: string;
  summary: string;
}

export interface UserSetup {
  home: string;
  office: string;
  transport: TransportMode;
  weather: WeatherCondition;
  normalTime: string;
}

export function predictCommute(
  transport: TransportMode,
  weather: WeatherCondition,
  dayOfWeek: number,
  arrivalTime: string = "09:00"
): ForecastResult {
  const weatherScores: Record<WeatherCondition, number> = {
    sunny: 0,
    cloudy: -8,
    rainy: -28,
    storm: -45,
  };

  const dayScores: Record<number, number> = {
    0: 10,
    1: -5,
    2: 5,
    3: 3,
    4: -20,
    5: 15,
    6: 18,
  };

  const transportBase: Record<TransportMode, number> = {
    metro: 75,
    bus: 65,
    car: 68,
    bike: 70,
  };

  const base = transportBase[transport];
  const weatherAdj = weatherScores[weather];
  const dayAdj = dayScores[dayOfWeek] ?? 0;
  const noise = weather === "storm" ? -3 : 0;

  const score = Math.max(
  10,
  Math.min(100, base + weatherAdj + dayAdj + noise)
);

  const baseTimes: Record<TransportMode, number> = {
    metro: 44,
    bus: 55,
    car: 48,
    bike: 38,
  };

  const baseTime = baseTimes[transport];
  const delayFactor = (100 - score) / 100;
  const travelTime = Math.round(baseTime * (1 + delayFactor * 0.8));
  const delay = Math.max(0, travelTime - baseTime);

  const delayRisk: "Low" | "Medium" | "High" =
    score >= 80 ? "Low" : score >= 50 ? "Medium" : "High";

const [ah, am] = arrivalTime.split(":").map(Number);
const arrivalMins = ah * 60 + am;

const leaveAtMins = arrivalMins - travelTime;
const sh = Math.floor(leaveAtMins / 60);
const sm = leaveAtMins % 60;
const ampm = sh >= 12 ? "PM" : "AM";
const sh12 = sh === 0 ? 12 : sh > 12 ? sh - 12 : sh;
const leaveTime = `${sh12}:${sm.toString().padStart(2, "0")} ${ampm}`;

const idealLeaveAtMins = arrivalMins - (travelTime - delay);
const extraMins = Math.max(0, idealLeaveAtMins - leaveAtMins);

  const weatherLabels: Record<WeatherCondition, string> = {
    sunny: "Sunny ☀️",
    cloudy: "Cloudy ⛅",
    rainy: "Rainy 🌧️",
    storm: "Storm ⛈️",
  };

  const weatherIcons: Record<WeatherCondition, string> = {
    sunny: "☀️",
    cloudy: "⛅",
    rainy: "🌧️",
    storm: "⛈️",
  };

  const insights: Record<WeatherCondition, Record<TransportMode, string>> = {
    sunny: {
      metro: "Smooth sailing today. Sunny skies and light traffic — a rare Chennai commute gift.",
      bus: "Good day for bus travel. Expect minimal delays on clear roads.",
      car: "Great driving conditions. GST Road should be fairly clear.",
      bike: "Perfect biking weather. Roads clear and weather cooperative.",
    },
    cloudy: {
      metro: "Overcast but manageable. Metro avoids road unpredictability entirely.",
      bus: "Cloudy conditions — roads okay but keep an eye on afternoon showers.",
      car: "Watch for possible drizzle post-3PM. Carry an umbrella.",
      bike: "Cloudy but rideable. Rain probability ~30% by evening.",
    },
    rainy: {
      metro: "Rain expected — Metro is the clear winner today. Roads will be congested.",
      bus: "Rain will slow buses significantly. Add 20 min buffer.",
      car: "Heavy rain on GST Road means 1.5x normal travel time.",
      bike: "Risky day to bike. Rain + potholes = danger. Consider Metro instead.",
    },
    storm: {
      metro: "Storm conditions — Metro only safe option. Road travel inadvisable.",
      bus: "Storm-level disruption. Bus services may be delayed or cancelled.",
      car: "Do not drive in storm unless absolutely necessary.",
      bike: "Do NOT ride a bike. Storm conditions are dangerous. Take Metro.",
    },
  };

  const ecoSavings: Record<TransportMode, number> = {
    metro: 1.9,
    bus: 0.8,
    car: 0,
    bike: 2.3,
  };

  const altSuggestions: Record<TransportMode, string> = {
    metro: "Metro is already your top choice — it bypasses all road traffic today.",
    bus: `Metro can reduce travel time by ${Math.round(travelTime * 0.15)} minutes on this route.`,
    car: `Metro can reduce travel time by ${Math.round(travelTime * 0.22)} minutes and avoid road congestion.`,
    bike: `Metro is faster today by ~${Math.round(travelTime * 0.1)} minutes and avoids weather risk.`,
  };

  const summaries: Record<WeatherCondition, string> = {
    sunny: `Great commute day ahead. Clear skies and light traffic make this one of the easier Chennai mornings. Leave at your normal time — conditions are well above average.`,
    cloudy: `Moderate conditions tomorrow. Overcast skies with a chance of afternoon showers. Peak hour traffic will add about ${delay} minutes. Leave by ${leaveTime} to arrive on time.`,
    rainy: `Tough day ahead. Rain + peak-hour traffic is a difficult combination on Chennai roads. Leave ${extraMins} minutes earlier. Metro strongly recommended.`,
    storm: `Very tough conditions. Storm forecast means severe disruptions across all transport modes. Take Metro if you must commute. Add 30–40 min buffer. Consider WFH today.`,
  };

  return {
    score: Math.round(score),
    travelTime,
    delay,
    delayRisk,
    leaveTime,
    extraMins,
    weatherLabel: weatherLabels[weather],
    weatherIcon: weatherIcons[weather],
    insight: insights[weather][transport],
    ecoSaving: ecoSavings[transport],
    altSuggestion: altSuggestions[transport],
    summary: summaries[weather],
  };
}
export function weatherFromRainProbability(
  rainProbability: number
): WeatherCondition {
  if (rainProbability < 20) {
    return "sunny";
  }

  if (rainProbability < 50) {
    return "cloudy";
  }

  if (rainProbability < 80) {
    return "rainy";
  }

  return "storm";
}