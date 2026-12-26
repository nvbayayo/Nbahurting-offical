import {json,method} from "./_lib/core.js";
export default function handler(req,res){
 if(!method(req,res,["GET"]))return;
 json(res,200,{url:process.env.SUPABASE_URL||"",anonKey:process.env.SUPABASE_ANON_KEY||""});
}
