import {db,json,method,admin} from "./_lib/core.js";
export default async function handler(req,res){
 if(!method(req,res,["POST","GET","PATCH"]))return;
 if(req.method==="POST"){
  const b=req.body||{};
  if(!b.product_id||!b.player_id||!b.customer_name||!b.contact)return json(res,400,{error:"Complete all required order details."});
  const {data:p,error:pe}=await db.from("products").select("id,game,name,price_inr,active").eq("id",b.product_id).eq("active",true).single();
  if(pe||!p)return json(res,404,{error:"Package is unavailable."});
  const row={order_code:"NH-"+crypto.randomUUID().slice(0,8).toUpperCase(),product_id:p.id,game:p.game,product_name:p.name,amount_inr:p.price_inr,player_id:String(b.player_id).slice(0,80),server_id:String(b.server_id||"").slice(0,40),customer_name:String(b.customer_name).slice(0,100),contact:String(b.contact).slice(0,120),status:"Awaiting payment",payment_status:"Unpaid"};
  const {data,error}=await db.from("orders").insert(row).select("id,order_code,game,product_name,amount_inr,status,payment_status,created_at").single();
  if(error)return json(res,500,{error:"Could not create order."});return json(res,201,{order:data});
 }
 if(!await admin(req))return json(res,401,{error:"Admin login required."});
 if(req.method==="GET"){
  const {data,error}=await db.from("orders").select("*").order("created_at",{ascending:false}).limit(250);
  if(error)return json(res,500,{error:"Could not load orders."});return json(res,200,{orders:data});
 }
 const b=req.body||{};const allowedStatus=["Awaiting payment","Payment checking","Processing","Completed","Rejected"];
 const allowedPay=["Unpaid","Proof submitted","Approved","Rejected"];
 const update={};
 if(allowedStatus.includes(b.status))update.status=b.status;
 if(allowedPay.includes(b.payment_status))update.payment_status=b.payment_status;
 if(!Object.keys(update).length)return json(res,400,{error:"No valid status update supplied."});
 const {data,error}=await db.from("orders").update(update).eq("id",b.id).select().single();
 if(error)return json(res,500,{error:"Could not update order."});return json(res,200,{order:data});
}
