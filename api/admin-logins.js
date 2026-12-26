import { json, method, issueSession } from "./_lib/core.js";
export default async function handler(req,res) {
  if(!method(req,res,["POST"])) return;
  const {username,password}=req.body||{};
  if(!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET || process.env.SESSION_SECRET.length<32)
    return json(res,503,{error:"Admin environment variables are not configured."});
  if(username!==process.env.ADMIN_USERNAME || password!==process.env.ADMIN_PASSWORD)
    return json(res,401,{error:"Incorrect username or password."});
  return json(res,200,{token:await issueSession()});
}
