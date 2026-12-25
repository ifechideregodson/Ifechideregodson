import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { sql } from "@/lib/db";
import { createAdminSession } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    const allowedEmail = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
    if (typeof email !== "string" || email.toLowerCase().trim() !== allowedEmail || typeof password !== "string") {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }
    const rows = await sql`SELECT email, password_hash FROM portfolio_admins WHERE email = ${allowedEmail} LIMIT 1`;
    if (!rows.length || !(await bcrypt.compare(password, rows[0].password_hash))) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }
    await createAdminSession(allowedEmail);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Admin login failed", error);
    return NextResponse.json({ error: "Unable to sign in right now." }, { status: 500 });
  }
}
