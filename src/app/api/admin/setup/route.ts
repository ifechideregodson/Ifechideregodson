import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { sql } from "@/lib/db";
import { createAdminSession } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function GET() {
  const rows = await sql`SELECT COUNT(*)::int AS count FROM portfolio_admins`;
  return NextResponse.json({ setupRequired: Number(rows[0].count) === 0 });
}

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const allowedEmail = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
    if (!email || String(email).toLowerCase().trim() !== allowedEmail) {
      return NextResponse.json({ error: "This email is not authorised to administer this site." }, { status: 403 });
    }
    if (typeof password !== "string" || password.length < 12) {
      return NextResponse.json({ error: "Choose a password with at least 12 characters." }, { status: 400 });
    }
    const existing = await sql`SELECT id FROM portfolio_admins LIMIT 1`;
    if (existing.length) return NextResponse.json({ error: "Admin setup has already been completed. Please sign in." }, { status: 409 });
    const hash = await bcrypt.hash(password, 12);
    await sql`INSERT INTO portfolio_admins (email, password_hash) VALUES (${allowedEmail}, ${hash})`;
    await createAdminSession(allowedEmail);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Admin setup failed", error);
    return NextResponse.json({ error: "Unable to complete setup. Please try again." }, { status: 500 });
  }
}
