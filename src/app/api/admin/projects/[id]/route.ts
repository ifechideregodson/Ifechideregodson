import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { sql } from "@/lib/db";
export const runtime = "nodejs";
export async function PATCH(request:Request,{params}:{params:Promise<{id:string}>}) {
  if(!await getAdminSession()) return NextResponse.json({error:"Unauthorized"},{status:401});
  const {id}=await params; const p=await request.json(); const rawUrl=String(p.url||"").trim(); const projectUrl=rawUrl?( (rawUrl.toLowerCase().startsWith("http://")||rawUrl.toLowerCase().startsWith("https://"))?rawUrl:"https://"+rawUrl):null; if(projectUrl){try{const u=new URL(projectUrl);if(!["http:","https:"].includes(u.protocol)||!u.hostname.includes("."))throw new Error();}catch{return NextResponse.json({error:"Enter a valid project URL, such as github.com/username/project."},{status:400});}}
  try {
    await sql`UPDATE portfolio_projects SET title=${p.title},slug=${p.slug},category=${p.category},description=${p.description||""},tags=${JSON.stringify(Array.isArray(p.tags)?p.tags:[])},status=${p.status||"In progress"},url=${projectUrl},featured=${!!p.featured},published=${p.published!==false},updated_at=NOW() WHERE id=${id}`;
    return NextResponse.json({ok:true});
  } catch { return NextResponse.json({error:"Could not update project. Ensure its slug is unique."},{status:400}); }
}
export async function DELETE(_request:Request,{params}:{params:Promise<{id:string}>}) {
  if(!await getAdminSession()) return NextResponse.json({error:"Unauthorized"},{status:401});
  const {id}=await params; await sql`DELETE FROM portfolio_projects WHERE id=${id}`; return NextResponse.json({ok:true});
}
