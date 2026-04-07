import { NextResponse } from "next/server";
import { contactSubmissionSchema } from "@/lib/validators";

type WebhookPayload = {
  source: "dhl-express-business-site";
  submittedAt: string;
  inquiry: {
    fullName: string;
    company: string;
    email: string;
    phone?: string;
    topic?: string;
    shipmentType?: string;
    avgWeeklyShipments?: string;
    originCountry?: string;
    destinationCountries?: string;
    message: string;
  };
};

async function forwardToWebhook(payload: WebhookPayload): Promise<void> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (!webhookUrl) {
    return;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.CONTACT_WEBHOOK_SECRET
        ? { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_SECRET}` }
        : {}),
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Webhook request failed with ${response.status}${errorText ? `: ${errorText}` : ""}`,
    );
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = contactSubmissionSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Invalid request body.",
          errors: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const data = parsed.data;

    const payload: WebhookPayload = {
      source: "dhl-express-business-site",
      submittedAt: new Date().toISOString(),
      inquiry: {
        fullName: data.fullName,
        company: data.company,
        email: data.email,
        phone: data.phone || undefined,
        topic: data.topic,
        shipmentType: data.shipmentType,
        avgWeeklyShipments: data.avgWeeklyShipments,
        originCountry: data.originCountry,
        destinationCountries: data.destinationCountries,
        message: data.message,
      },
    };

    await forwardToWebhook(payload);

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thanks—your message has been received. A DHL Express specialist will reach out within 1 business day.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("POST /api/contact error:", error);

    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process your inquiry at the moment. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}
