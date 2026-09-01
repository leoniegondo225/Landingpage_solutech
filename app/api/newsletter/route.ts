import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Placeholder subscription endpoint. Swap the body of this handler for a
 * call to the real newsletter/CRM provider once one is chosen.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { message: "Merci de renseigner une adresse e-mail valide." },
      { status: 400 },
    );
  }

  return NextResponse.json({
    message: "Merci ! Vous recevrez bientôt nos actualités.",
  });
}
