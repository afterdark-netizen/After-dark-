import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
const MAX_BYTES = 250 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["video/mp4","video/webm","video/quicktime"]);
export async function POST(request: Request) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({error:"AUTH_NOT_CONFIGURED"},{status:503});
  const {data:{user}} = await supabase.auth.getUser();
  if (!user) return NextResponse.json({error:"SIGN_IN_REQUIRED"},{status:401});
  const body = await request.json().catch(()=>null) as null | {fileName?:string;contentType?:string;size?:number;rightsConfirmed?:boolean;nonExplicitConfirmed?:boolean};
  if (!body || typeof body.fileName!=="string" || !body.fileName.trim()) return NextResponse.json({error:"INVALID_FILE"},{status:400});
  if (!body.contentType || !ALLOWED_TYPES.has(body.contentType)) return NextResponse.json({error:"UNSUPPORTED_FORMAT"},{status:415});
  if (!Number.isFinite(body.size) || !body.size || body.size>MAX_BYTES) return NextResponse.json({error:"FILE_TOO_LARGE",maxBytes:MAX_BYTES},{status:413});
  if (body.rightsConfirmed!==true || body.nonExplicitConfirmed!==true) return NextResponse.json({error:"CONTENT_DECLARATION_REQUIRED"},{status:400});
  const bucket=process.env.SUPABASE_MEDIA_BUCKET||"creator-media";
  const safeName=body.fileName.replace(/[^a-zA-Z0-9._-]/g,"_").slice(-100);
  const path=user.id+"/"+crypto.randomUUID()+"-"+safeName;
  const {data,error}=await supabase.storage.from(bucket).createSignedUploadUrl(path,{upsert:false});
  if(error)return NextResponse.json({error:"PRIVATE_STORAGE_UNAVAILABLE",message:error.message},{status:503});
  return NextResponse.json({bucket,path:data.path,token:data.token,expiresInSeconds:120});
}