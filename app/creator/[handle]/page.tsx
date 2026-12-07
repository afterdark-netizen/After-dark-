import Link from "next/link";
import {notFound} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
export default async function CreatorPage({params}:{params:Promise<{handle:string}>}){
 const {handle}=await params;const s=await createClient();if(!s)notFound();
 const {data,error}=await s.from("profiles").select("handle,display_name,bio").eq("handle",handle.toLowerCase()).single();
 if(error||!data)notFound();
 return <main><nav className="nav"><Link className="wordmark" href="/">AFTER<span>DARK</span></Link><Link className="nav-link" href="/explore">EXPLORE ↗</Link></nav><section className="subpage"><div className="eyebrow">CREATOR PROFILE</div><h1>{data.display_name.toUpperCase()}<br/><em>@{data.handle}</em></h1><div className="panel"><h2>About the creator</h2><p className="about-copy">{data.bio||"This creator is building their world. New work will appear here after review."}</p><span className="status">AFTERDARK CREATOR</span></div><Link className="cta" href="/explore">BACK TO EXPLORE ↗</Link></section></main>;
}