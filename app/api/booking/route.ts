import { availability, createHold, type HoldRequest } from "@/lib/bookings";
import { clientIp, sameOrigin } from "@/lib/guard";
import { isDate } from "@/lib/schedule";

// The website's enquiry form: same calendar and rules as the receptionist.

const MAX_BODY_BYTES = 2_500;
const TEXT_FIELDS = ["name", "mobile", "email", "ceremony", "date", "slot", "location", "notes"] as const;
const json = (status: number, body: object) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const date = q.get("date") ?? "";
  const ceremony = q.get("ceremony") ?? "";
  const guests = Number(q.get("guests"));
  if (!isDate(date) || !ceremony || !Number.isInteger(guests)) return json(400, { error: "Invalid request" });
  try {
    return json(200, await availability({ ceremony, date, guests }));
  } catch (err) {
    console.error("[booking] availability error", err instanceof Error ? err.message : err);
    return json(500, { error: "Something went wrong" });
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json(403, { error: "Forbidden" });
  if (!req.headers.get("content-type")?.startsWith("application/json")) return json(415, { error: "Unsupported media type" });

  let input: HoldRequest | null = null;
  try {
    const raw = await req.text();
    const body = raw.length > MAX_BODY_BYTES ? null : JSON.parse(raw);
    if (body && TEXT_FIELDS.every((f) => typeof body[f] === "string") && Number.isInteger(body.guests)) input = body;
  } catch {
    input = null;
  }
  if (!input) return json(400, { error: "Invalid request" });

  try {
    const result = await createHold(input, { channel: "form", sender: clientIp(req) });
    return json(result.held ? 200 : 409, result);
  } catch (err) {
    console.error("[booking] hold error", err instanceof Error ? err.message : err);
    return json(500, { error: "Something went wrong" });
  }
}
