import { createClient } from "@supabase/supabase-js";
import { SignJWT, jwtVerify } from "jose";

export const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false }
});
const secret = new TextEncoder().encode(process.env.SESSION_SECRET || "");
export function json(res, status, data) { res.status(status).setHeader("Content-Type","application/json").send(JSON.stringify(data)); }
export function method(req,res,allowed) {
  if (!allowed.includes(req.method)) { res.setHeader("Allow",allowed.join(", ")); json(res,405,{error:"Method not allowed"}); return false; }
  return true;
}
export async function admin(req) {
  const token=(req.headers.authorization||"").replace(/^Bearer\s+/i,"");
  if (!token || secret.length<32) return false;
  try { const {payload}=await jwtVerify(token,secret); return payload.role==="admin"; } catch { return false; }
}
export async function issueSession() {
  return new SignJWT({role:"admin"}).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime("8h").sign(secret);
}
export function configured() {
  return !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.SESSION_SECRET?.length>=32);
}
