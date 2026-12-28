# NBAHURTING Official Store — Neon Arena

This is a deployable frontend and serverless API starter. SBI API and automatic payment verification are removed. Customers pay using any UPI app to `nbay55152-1@oksbi` and submit their UTR. You must independently check the payment in your bank/UPI app before approving.

## Setup
1. Deploy to Vercel.
2. Create a Vercel KV/Redis REST store and set `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
3. Set `ADMIN_TOKEN`, `LIANA_API_BASE`, and `LIANA_API_KEY` as server-side environment variables, then redeploy.
4. Never expose these secrets in frontend code or share them publicly.

## Approve/reject
POST `/api/admin-order`, header `x-admin-token: YOUR_ADMIN_TOKEN`, JSON `{"order_ref":"NH-XXXXXXXX","action":"approve"}` or `"reject"`.
GET `/api/order-status?order_ref=NH-XXXXXXXX` with the same header.

Approval calls Liana `POST /order` with `product_id`, `customer_id`, and optional `zone_id`. Confirm each product's required fields in the Liana dashboard first; products with extra field_config requirements need payload changes. Test with a safe product before going live.

## Webhook
No payment webhook is configured: SBI integration was removed and UTR text is not a trusted payment event. The admin approval endpoint is the trusted action in this version. Liana callback/status webhooks are not guessed because their current payload/signature contract has not been provided.
