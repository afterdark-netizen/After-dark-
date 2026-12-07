"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    const data = new FormData(event.currentTarget);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email: String(data.get("email")),
        password: String(data.get("password")),
        options: { data: { display_name: String(data.get("displayName")).trim() } },
      });
      if (error) throw error;
      setMessage("Account request received. Check your email for the verification link, then sign in.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not create account."); }
    finally { setBusy(false); }
  }
  return <main className="subpage"><nav className="nav"><Link className="wordmark" href="/">AFTER<span>DARK</span></Link><Link className="nav-link" href="/login">SIGN IN ↗</Link></nav><section className="panel auth-panel"><div className="eyebrow">JOIN THE CREATIVE COMMUNITY</div><h1>CREATE YOUR<br/><em>ACCOUNT.</em></h1><p className="about-copy">Set up your creator identity and manage your original animation and creative work.</p><form onSubmit={submit} className="auth-form"><label>DISPLAY NAME<input name="displayName" minLength={2} maxLength={40} required autoComplete="name"/></label><label>EMAIL ADDRESS<input name="email" type="email" required autoComplete="email"/></label><label>PASSWORD<input name="password" type="password" minLength={10} required autoComplete="new-password"/></label><label className="checkline"><input type="checkbox" required/> I agree to the terms and confirm I will only publish lawful, non-explicit creative work that I own or have permission to share.</label><button className="cta" disabled={busy}>{busy ? "CREATING…" : "CREATE ACCOUNT ↗"}</button></form>{message && <p className="form-message" role="status">{message}</p>}<p className="about-copy">Already registered? <Link href="/login">Sign in</Link></p></section></main>;
}
