import {db,json,method,admin} from "./_lib/core.js";
export default async function handler(req,res){
 if(!method(req,res,["POST"]))return;
 if(!await admin(req))return json(res,401,{error:"Admin login required."});
 const {path}=req.body||{};if(!path||!String(path).startsWith("payment-proofs/"))return json(res,400,{error:"Invalid proof path."});
 const {data,error}=await db.storage.from("payment-proofs").createSignedUrl(path,60*5);
 if(error)return json(res,404,{error:"Proof image unavailable."});return json(res,200,{url:data.signedUrl});
}
