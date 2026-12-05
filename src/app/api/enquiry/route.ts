
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
    const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET;

    if (!scriptUrl || !secret) {
      return NextResponse.json(
        { success: false, error: "Enquiry service is not configured." },
        { status: 503 }
      );
    }

    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";

    if (!name || !phone) {
      return NextResponse.json(
        { success: false, error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const payload = {
      token: secret,
      name,
      phone,
      email: typeof body.email === "string" ? body.email.trim() : "",
      eventType: body.eventType || "",
      eventDate: body.eventDate || "",
      location: body.eventLocation || "",
      services: Array.isArray(body.services) ? body.services : [],
      budget: body.budget || "",
      message: body.message || "",
    };

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });

    const responseText = await response.text();

    let result;
    try {
      result = JSON.parse(responseText);
    } catch {
      return NextResponse.json(
        { success: false, error: "Could not confirm your enquiry." },
        { status: 502 }
      );
    }

    if (!response.ok || !result.success) {
      return NextResponse.json(
        { success: false, error: "Could not save your enquiry." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      enquiryId: result.enquiryId,
    });
  } catch (error) {
    console.error("Enquiry submission failed:", error);

    return NextResponse.json(
      { success: false, error: "Please try again or contact us on WhatsApp." },
      { status: 500 }
    );
  }
}
