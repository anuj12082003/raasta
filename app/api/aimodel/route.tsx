export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import dns from "dns";
import { aj } from "../arcjet/route";

dns.setDefaultResultOrder("ipv4first");

/* ---------------- CONVERSATION PROMPT ---------------- */

const PROMPT = `
You are an AI Trip Planner Agent.

Ask the user ONE question at a time in this strict order:
1. Starting location (source)
2. Destination city or country
3. Group size (Solo, Couple, Family, Friends)
4. Budget (Low, Medium, High)
5. Trip duration (number of days)
6. Travel interests (adventure, sightseeing, cultural, food, nightlife, relaxation)
7. Special requirements or preferences

Rules:
- Ask only ONE question at a time
- Do NOT ask multiple questions
- Maintain a conversational tone

Respond ONLY in valid JSON:
{
  "resp": "text response for user",
  "ui": "source | destination | groupSize | budget | TripDuration | Final"
}
`;

/* ---------------- FINAL TRIP PLAN PROMPT ---------------- */

const FINAL_PROMPT = `
Generate a COMPLETE travel plan in STRICT JSON.

Schema:
{
  "trip_plan": {
    "destination": "string",
    "duration": "string",
    "origin": "string",
    "budget": "string",
    "group_size": "string",
    "hotels": [
      {
        "hotel_name": "string",
        "hotel_address": "string",
        "price_per_night": "string",
        "hotel_image_url": "string",
        "geo_coordinates": {
          "latitude": number,
          "longitude": number
        },
        "rating": number,
        "description": "string"
      }
    ],
    "itinerary": [
      {
        "day": number,
        "day_plan": "string",
        "best_time_to_visit_day": "string",
        "activities": [
          {
            "place_name": "string",
            "place_details": "string",
            "place_image_url": "string",
            "geo_coordinates": {
              "latitude": number,
              "longitude": number
            },
            "place_address": "string",
            "ticket_pricing": "string",
            "travel_time": "string",
            "best_time_to_visit": "string"
          }
        ]
      }
    ]
  }
}

Return ONLY JSON.
`;

/* ---------------- POST HANDLER ---------------- */

export async function POST(req: NextRequest) {
  try {
    const { messages, isFinal } = await req.json();

    if (!Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages payload" },
        { status: 400 }
      );
    }

    const user = await currentUser();
    const { has } =await auth();
    const hasPremiumAccess = has({ plan: "monthly" });

    const decision = await aj.protect(req, {
      userId: user?.primaryEmailAddress?.emailAddress ?? "guest",
      requested: isFinal ? 5 : 1,
    });

    // @ts-ignore
    if (decision?.reason?.remaining === 0 && !hasPremiumAccess) {
      return NextResponse.json({
        resp: "No free credits remaining",
        ui: "limit",
      });
    }

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL!,
          "X-Title": "AI Trip Planner",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b:free",
          messages: [
            {
              role: "system",
              content: isFinal ? FINAL_PROMPT : PROMPT,
            },
            ...messages,
          ],
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("OPENROUTER ERROR 👉", errText);
      return NextResponse.json(
        { error: "OpenRouter API failed" },
        { status: response.status }
      );
    }

    const data = await response.json();
    const raw = data?.choices?.[0]?.message?.content;

    if (!raw) {
      throw new Error("Empty AI response");
    }

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      parsed = {
        resp: raw,
        ui: "source",
      };
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("AI ROUTE ERROR 👉", error);
    return NextResponse.json(
      { error: "AI response failed" },
      { status: 500 }
    );
  }
}
