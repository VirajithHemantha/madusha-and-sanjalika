import { sendToSheet } from "@/lib/sheet";

// Saves a wish to the "Wishes" tab of the sheet. Wishes are never shown on the site.
export async function POST(req: Request) {
  let body: { name?: string; message?: string; invitedAs?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (!body.name?.trim() || !body.message?.trim()) {
    return Response.json({ ok: false, error: "Name and message are required." }, { status: 400 });
  }

  return sendToSheet({ name: body.name, message: body.message, invitedAs: body.invitedAs, type: "wish" });
}
