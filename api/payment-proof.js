import {db,json,method,admin} from "./_lib/core.js";
export default async function handler(req,res){
 if(!method(req,res,["POST"]))return;
 const b=req.body||{};
 if(!b.order_code||!b.utr||!b.proof_path)return json(res,400,{error:"Order ID, UTR and payment proof are required."});
 if(String(b.utr).length<6||String(b.utr).length>80)return json(res,400,{error:"Enter a valid UTR/reference number."});
 const {data,error}=await db.from("orders").update({utr:String(b.utr),proof_path:String(b.proof_path),payment_status:"Proof submitted",status:"Payment checking"}).eq("order_code",String(b.order_code)).select("order_code").single();
 if(error||!data)return json(res,404,{error:"Order not found or proof could not be submitted."});
 return json(res,200,{ok:true,message:"Payment proof submitted for manual verification."});
}
