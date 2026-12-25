"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter(); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const res=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:"ifechideregodson@gmail.com",password})});
      const data=await res.json(); if(!res.ok) setError(data.error||"Sign in failed."); else router.replace("/admin");
    } catch { setError("Could not connect. Try again."); } finally { setBusy(false); }
  }
  return <main className="admin-shell"><form className="admin-panel" onSubmit={submit}><p className="admin-kicker">PRIVATE ADMINISTRATION</p><h1>Welcome back</h1><p>Sign in as <strong>ifechideregodson@gmail.com</strong>.</p><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></label>{error&&<p className="admin-error">{error}</p>}<button disabled={busy}>{busy?"Signing in…":"Sign in"}</button><a href="/">← Back to portfolio</a></form></main>;
}
