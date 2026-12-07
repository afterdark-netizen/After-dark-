"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter(); const [busy,setBusy] = useState(false); const [message,setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    const data = new FormData(event.currentTarget);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email:String(data.get("email")), password:String(data.get("password")) });
      if (error) throw error;
      router.push("/account"); router.refresh();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not sign in."); }
    finally { setBusy(false); }
  }
  return <main className="subpage"><nav className="nav"><Link className="wordmark" href="/">AFTER<span>DARK</span></Link><Link className="nav-link" href="/signup">CREATE ACCOUNT ↗</Link></nav><section className="panel auth-panel"><div className="eyebrow">WELCOME BACK</div><h1>ENTER THE<br/><em>STUDIO.</em></h1><form onSubmit={submit} className="auth-form"><label>EMAIL ADDRESS<input name="email" type="email" required autoComplete="email"/></label><label>PASSWORD<input name="password" type="password" required autoComplete="current-password"/></label><button className="cta" disabled={busy}>{busy ? "SIGNING IN…" : "SIGN IN ↗"}</button></form>{message && <p className="form-message" role="alert">{message}</p>}<p className="about-copy">New here? <Link href="/signup">Create an account</Link></p></section></main>;
}
