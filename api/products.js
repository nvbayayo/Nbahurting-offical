import {db,json,method,admin} from "./_lib/core.js";
export default async function handler(req,res){
 if(!method(req,res,["GET","POST","PATCH","DELETE"]))return;
 if(req.method==="GET"){
  const {data,error}=await db.from("products").select("id,game,name,description,price_inr,active,sort_order").eq("active",true).order("sort_order");
  if(error)return json(res,500,{error:"Could not load catalogue."}); return json(res,200,{products:data});
 }
 if(!await admin(req))return json(res,401,{error:"Admin login required."});
 if(req.method==="POST"||req.method==="PATCH"){
  const p=req.body||{}; const payload={game:String(p.game||"").slice(0,40),name:String(p.name||"").slice(0,100),description:String(p.description||"").slice(0,180),price_inr:Number(p.price_inr),active:p.active!==false,sort_order:Number(p.sort_order||0)};
  if(!payload.game||!payload.name||!Number.isFinite(payload.price_inr)||payload.price_inr<0)return json(res,400,{error:"Enter a name, game and valid INR price."});
  const q=req.method==="POST"?db.from("products").insert(payload).select().single():db.from("products").update(payload).eq("id",p.id).select().single();
  const {data,error}=await q;if(error)return json(res,500,{error:"Could not save product."});return json(res,200,{product:data});
 }
 const {error}=await db.from("products").delete().eq("id",req.body?.id);
 if(error)return json(res,500,{error:"Could not delete product."});return json(res,200,{ok:true});
}
