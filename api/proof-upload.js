import {db,json,method} from "./_lib/core.js";
export default async function handler(req,res){
 if(!method(req,res,["POST"]))return;
 const b=req.body||{};
 if(!b.order_code||!b.filename||!b.content_type)return json(res,400,{error:"Missing upload details."});
 const allowed=["image/jpeg","image/png","image/webp"];
 if(!allowed.includes(b.content_type))return json(res,400,{error:"Upload JPG, PNG or WEBP only."});
 const safe=String(b.filename).replace(/[^a-zA-Z0-9._-]/g,"_").slice(0,80);
 const path=`payment-proofs/${String(b.order_code).replace(/[^A-Z0-9-]/gi,"")}/${Date.now()}-${safe}`;
 const {data,error}=await db.storage.from("payment-proofs").createSignedUploadUrl(path);
 if(error)return json(res,500,{error:"Could not prepare secure upload. Check private storage bucket setup."});
 return json(res,200,{path,token:data.token});
}
