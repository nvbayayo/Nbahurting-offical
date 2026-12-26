import {db,json,method} from "./_lib/core.js";
export default async function handler(req,res){
 if(!method(req,res,["GET"]))return;
 const code=String(req.query.code||"").trim().toUpperCase();
 if(!code)return json(res,400,{error:"Enter an order ID."});
 const {data,error}=await db.from("orders").select("order_code,game,product_name,amount_inr,status,payment_status,created_at").eq("order_code",code).single();
 if(error||!data)return json(res,404,{error:"Order not found."});return json(res,200,{order:data});
}
