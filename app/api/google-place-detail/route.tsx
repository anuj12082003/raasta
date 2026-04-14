import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    const { placeName } = await req.json();

    const BASE_URL = "https://api.geoapify.com/v2/places";

    const result = await axios.get(BASE_URL, {
      params: {
        text: placeName,
        format: "json",
        limit: 1,
        apiKey: process.env.GOOGLE_PLACE_API_KEY,
      },
    });

    const place = result?.data?.features?.[0];

    if (!place) {
      return NextResponse.json(
        { error: "No place found" },
        { status: 404 }
      );
    }

    const photoUrl =
      place?.properties?.datasource?.raw?.photo ||
      place?.properties?.image ||
      null;

    return NextResponse.json({
      name: place.properties.name,
      place_id: place.properties.place_id,
      photoUrl,
    });
  } catch (e) {
    return NextResponse.json(
      { error: "Failed to fetch place details" },
      { status: 500 }
    );
  }
}
