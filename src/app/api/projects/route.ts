import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
export const revalidate = 60;
export async function GET() {
  try {
    const rows=await sql`SELECT id,title,slug,category,description,tags,status,url,featured FROM portfolio_projects WHERE published=true ORDER BY featured DESC,sort_order ASC,created_at DESC`;
    return NextResponse.json(rows,{headers:{"Cache-Control":"public, s-maxage=60, stale-while-revalidate=300"}});
  } catch {
    return NextResponse.json({error:"Projects are temporarily unavailable."},{status:503});
  }
}
