import { wedding } from "./wedding";

// Sends a row to the Google Apps Script web app (google-apps-script/Code.gs),
// which writes RSVPs and wishes to separate tabs of the couple's sheet.
export async function sendToSheet(payload: Record<string, unknown>): Promise<Response> {
  const url = process.env.RSVP_SCRIPT_URL || wedding.rsvpScriptUrl;
  if (!url) return Response.json({ ok: false, error: "The Google Sheet is not connected yet." }, { status: 500 });

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });
    const result = await res.json();
    return Response.json(result, { status: result.ok ? 200 : 502 });
  } catch {
    return Response.json({ ok: false, error: "Could not reach the Google Sheet." }, { status: 502 });
  }
}
