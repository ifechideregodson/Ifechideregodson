import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { sql } from "@/lib/db";
export const runtime = "nodejs";
export async function GET() {
  if (!await getAdminSession()) return NextResponse.json({error:"Unauthorized"},{status:401});
  const rows=await sql`SELECT id,title,slug,category,description,tags,status,url,featured,published FROM portfolio_projects ORDER BY featured DESC,sort_order ASC,created_at DESC`;
  return NextResponse.json(rows);
}
export async function POST(request:Request) {
  if (!await getAdminSession()) return NextResponse.json({error:"Unauthorized"},{status:401});
  try {
    const p=await request.json(); const rawUrl=String(p.url||"").trim(); const projectUrl=rawUrl?( (rawUrl.toLowerCase().startsWith("http://")||rawUrl.toLowerCase().startsWith("https://"))?rawUrl:"https://"+rawUrl):null; if(projectUrl){try{const u=new URL(projectUrl);if(!["http:","https:"].includes(u.protocol)||!u.hostname.includes("."))throw new Error();}catch{return NextResponse.json({error:"Enter a valid project URL, such as github.com/username/project."},{status:400});}} const slug=String(p.slug||p.title||"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    if(!p.title||!slug||!p.category) return NextResponse.json({error:"Title and category are required."},{status:400});
    const rows=await sql`INSERT INTO portfolio_projects(title,slug,category,description,tags,status,url,featured,published) VALUES(${p.title},${slug},${p.category},${p.description||""},${JSON.stringify(Array.isArray(p.tags)?p.tags:[])},${p.status||"In progress"},${projectUrl},${!!p.featured},${p.published!==false}) RETURNING id`;
    return NextResponse.json({ok:true,id:rows[0].id});
  } catch { return NextResponse.json({error:"Could not save project. Check that its title/slug is unique."},{status:400}); }
}
