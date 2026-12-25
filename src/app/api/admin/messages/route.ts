import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { sql } from "@/lib/db";
export const runtime="nodejs";
export async function GET() {
  if(!await getAdminSession()) return NextResponse.json({error:"Unauthorized"},{status:401});
  const rows=await sql`SELECT id,name,email,subject,message,read,created_at FROM portfolio_messages ORDER BY created_at DESC LIMIT 100`;
  return NextResponse.json(rows);
}
