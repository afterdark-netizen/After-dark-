import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SignOutButton from "./sign-out-button";

export default async function AccountPage() {
  const supabase = await createClient();
  if (!supabase) return <main className="subpage"><h1>ACCOUNT<br/><em>SETUP.</em></h1><p className="about-copy">Authentication is not connected yet. Add the Supabase environment variables to enable accounts.</p></main>;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const displayName = String(user.user_metadata?.display_name || user.email?.split("@")[0] || "Creator");
  return <main><nav className="nav"><Link className="wordmark" href="/">AFTER<span>DARK</span></Link><Link className="nav-link" href="/explore">EXPLORE ↗</Link></nav><section className="subpage"><div className="eyebrow">YOUR AFTERDARK ACCOUNT</div><h1>WELCOME,<br/><em>{displayName.toUpperCase()}.</em></h1><p className="about-copy">{user.email}</p><div className="panel"><h2>Your creator space</h2><p className="about-copy">Your account is active. Set up your public creator profile and manage your original creative work.</p><div className="account-actions"><Link className="cta" href="/profile">EDIT PROFILE ↗</Link><Link className="cta" href="/studio">OPEN STUDIO ↗</Link><SignOutButton/></div></div></section></main>;
}
