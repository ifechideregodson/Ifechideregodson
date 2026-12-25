"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminSetupPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError("");
    if (password !== confirm) return setError("Passwords do not match.");
    setBusy(true);
    try {
      const res = await fetch("/api/admin/setup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: "ifechideregodson@gmail.com", password }) });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Setup failed.");
      else router.replace("/admin");
    } catch { setError("Could not connect. Please try again."); }
    finally { setBusy(false); }
  }
  return <main className="admin-shell"><form className="admin-panel" onSubmit={submit}>
    <p className="admin-kicker">PRIVATE ADMINISTRATION</p><h1>Create your admin password</h1>
    <p>First-time setup for <strong>ifechideregodson@gmail.com</strong>. Choose a password of at least 12 characters.</p>
    <label>Password<input type="password" autoComplete="new-password" minLength={12} required value={password} onChange={e=>setPassword(e.target.value)}/></label>
    <label>Confirm password<input type="password" autoComplete="new-password" minLength={12} required value={confirm} onChange={e=>setConfirm(e.target.value)}/></label>
    {error && <p className="admin-error">{error}</p>}<button disabled={busy}>{busy ? "Setting up…" : "Create secure admin account"}</button>
    <a href="/">← Back to portfolio</a>
  </form></main>;
}
