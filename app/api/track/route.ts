import { NextResponse } from "next/server";
import { trackingQuerySchema } from "@/lib/validators";

type TrackingEvent = {
  dateTime: string;
  location: string;
  event: string;
};

type TrackingResponse = {
  trackingNumber: string;
  status: string;
  eta: string;
  events: TrackingEvent[];
};

const demoTrackingData: TrackingResponse = {
  trackingNumber: "1234567890",
  status: "In transit",
  eta: "Estimated delivery: Tue, Apr 9 (by end of day)",
  events: [
    {
      dateTime: "Mon, Apr 7 — 9:12 AM",
      location: "Plantation, FL, US",
      event: "Shipment picked up",
    },
    {
      dateTime: "Mon, Apr 7 — 6:40 PM",
      location: "Miami, FL, US",
      event: "Processed at facility",
    },
    {
      dateTime: "Tue, Apr 8 — 1:05 AM",
      location: "Cincinnati, OH, US",
      event: "Departed facility",
    },
    {
      dateTime: "Tue, Apr 8 — 9:30 AM",
      location: "Leipzig, DE",
      event: "Arrived at hub",
    },
  ],
};

async function fetchExternalTracking(
  trackingNumber: string,
): Promise<TrackingResponse | null> {
  const apiUrl = process.env.TRACKING_API_URL;
  const apiKey = process.env.TRACKING_API_KEY;

  if (!apiUrl || !apiKey) {
    return null;
  }

  const url = new URL(apiUrl);
  url.searchParams.set("trackingNumber", trackingNumber);

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Tracking provider error ${response.status}${errorText ? `: ${errorText}` : ""}`,
    );
  }

  const json = (await response.json()) as Partial<TrackingResponse>;

  if (
    !json ||
    typeof json.trackingNumber !== "string" ||
    typeof json.status !== "string" ||
    typeof json.eta !== "string" ||
    !Array.isArray(json.events)
  ) {
    throw new Error("Invalid response shape from tracking provider.");
  }

  return {
    trackingNumber: json.trackingNumber,
    status: json.status,
    eta: json.eta,
    events: json.events.map((event) => ({
      dateTime: String(event.dateTime ?? ""),
      location: String(event.location ?? ""),
      event: String(event.event ?? ""),
    })),
  };
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const trackingNumberParam = searchParams.get("trackingNumber");

    const parsed = trackingQuerySchema.safeParse({
      trackingNumber: trackingNumberParam,
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid tracking number.",
          errors: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const { trackingNumber } = parsed.data;

    if (trackingNumber === demoTrackingData.trackingNumber) {
      return NextResponse.json(
        {
          ...demoTrackingData,
        },
        { status: 200 },
      );
    }

    const external = await fetchExternalTracking(trackingNumber);

    if (external) {
      return NextResponse.json(external, { status: 200 });
    }

    return NextResponse.json(
      {
        trackingNumber,
        status: "Label created",
        eta: "Estimated delivery: Pending carrier scan",
        events: [
          {
            dateTime: new Date().toISOString(),
            location: "Origin facility",
            event: "Shipment information received",
          },
        ],
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("GET /api/track error:", error);

    return NextResponse.json(
      {
        ok: false,
        message: "Unable to fetch tracking details right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}
