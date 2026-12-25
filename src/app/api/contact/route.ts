import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
export const runtime = "nodejs";
export async function POST(request:Request) {
  try {
    const body=await request.json();
    const name=String(body.name||"").trim().slice(0,100);
    const email=String(body.email||"").trim().slice(0,254);
    const subject=String(body.subject||"").trim().slice(0,160);
    const message=String(body.message||"").trim().slice(0,5000);
    if(name.length<2||!/^\S+@\S+\.\S+$/.test(email)||message.length<10) return NextResponse.json({error:"Please provide your name, a valid email, and a message of at least 10 characters."},{status:400});
    await sql`INSERT INTO portfolio_messages(name,email,subject,message) VALUES(${name},${email},${subject},${message})`;
    return NextResponse.json({ok:true});
  } catch(error) {
    console.error("Contact submission failed",error);
    return NextResponse.json({error:"Your message could not be sent. Please try again later."},{status:500});
  }
}
