import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email || typeof email !== "string" || !email.includes("@")) {
    return Response.json({ ok: false, error: "Invalid email" }, { status: 400 });
  }

  console.log("[waitlist]", email);

  return Response.json({ ok: true });
}