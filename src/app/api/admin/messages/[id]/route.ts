import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { sql } from "@/lib/db";
export const runtime="nodejs";
export async function PATCH(request:Request,{params}:{params:Promise<{id:string}>}) {
  if(!await getAdminSession()) return NextResponse.json({error:"Unauthorized"},{status:401});
  const {id}=await params; const body=await request.json();
  await sql`UPDATE portfolio_messages SET read=${!!body.read} WHERE id=${id}`;
  return NextResponse.json({ok:true});
}
export async function DELETE(_request:Request,{params}:{params:Promise<{id:string}>}) {
  if(!await getAdminSession()) return NextResponse.json({error:"Unauthorized"},{status:401});
  const {id}=await params; await sql`DELETE FROM portfolio_messages WHERE id=${id}`;
  return NextResponse.json({ok:true});
}
