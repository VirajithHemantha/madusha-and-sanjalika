import { sendToSheet } from "@/lib/sheet";

// Saves an RSVP to the "RSVP" tab of the sheet.
export async function POST(req: Request) {
  let body: { name?: string; phone?: string; attending?: string; guests?: number; invitedAs?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (!body.name?.trim() || (body.attending !== "yes" && body.attending !== "no")) {
    return Response.json({ ok: false, error: "Name and attendance are required." }, { status: 400 });
  }

  return sendToSheet({ ...body, type: "rsvp" });
}
