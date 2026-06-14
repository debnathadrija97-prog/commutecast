import { NextResponse } from "next/server";

export async function GET() {
  const response = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=80.2707&daily=precipitation_probability_max&forecast_days=2"
  );

  const data = await response.json();

  return NextResponse.json(data);
}