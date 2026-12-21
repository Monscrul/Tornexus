import { Resend } from "resend";
import { schema } from "../../../lib/schema";
const limits = new Map<string, { count: number; expires: number }>();
function limited(key: string) {
  const now = Date.now();
  if (limits.size >= 5000) {
    for (const [k, v] of limits) if (v.expires <= now) limits.delete(k);
  }
  let bucket = limits.get(key);
  if (!bucket || bucket.expires <= now) {
    if (limits.size >= 5000) return true;
    bucket = { count: 0, expires: now + 900000 };
    limits.set(key, bucket);
  }
  return ++bucket.count > 5;
}
const fail = (status: number) => Response.json({ ok: false }, { status });
export async function POST(req: Request) {
  const {
    SITE_URL,
    RESEND_API_KEY,
    INQUIRY_FROM,
    INQUIRY_TO,
    CLIENT_IP_HEADER,
  } = process.env;
  if (req.headers.get("origin") !== new URL(SITE_URL || req.url).origin)
    return fail(403);
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json")
    return fail(415);
  if (
    limited((CLIENT_IP_HEADER && req.headers.get(CLIENT_IP_HEADER)) || "shared")
  )
    return fail(429);
  const reader = req.body?.getReader();
  if (!reader) return fail(400);
  let body = "";
  try {
    const decoder = new TextDecoder();
    let bytes = 0;
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > 12000) {
        await reader.cancel();
        return fail(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return fail(400);
  }
  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return fail(400);
  }
  const parsed = schema.safeParse(input);
  if (!parsed.success) return fail(400);
  if (!RESEND_API_KEY || !INQUIRY_FROM || !INQUIRY_TO) return fail(503);
  const data = parsed.data;
  try {
    const { error, data: receipt } = await new Resend(
      RESEND_API_KEY,
    ).emails.send({
      from: INQUIRY_FROM,
      to: INQUIRY_TO,
      replyTo: data.email,
      subject: "Tornexus consultation request",
      text: Object.entries(data)
        .filter(([k]) => k !== "website")
        .map(([k, v]) => k + " — " + v)
        .join("\n\n"),
    });
    if (error || !receipt?.id) return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
