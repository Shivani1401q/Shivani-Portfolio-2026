import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const message = String(formData.get("message") ?? "");

  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, message: "Please complete every field." }, { status: 400 });
  }

  // Connect this to Resend, Nodemailer, a database, or a Vercel integration in production.
  return NextResponse.json({
    ok: true,
    message: "Thanks. This demo endpoint received the message.",
    received: { name, email, message }
  });
}
