import { NextResponse } from 'next/server';

// DEMO STUB. For production, replace the body with PayJustNow's merchant API:
// 1. Create the checkout with your merchant credentials
//    (keep keys in .env.local, never in client code).
// 2. Return the redirect URL PayJustNow gives you.
// 3. Handle their callback/webhook to mark the order paid.
// Apply as a merchant at payjustnow.com to get credentials and docs.
export async function POST(req) {
  const { total } = await req.json();
  const ref = 'CPI-' + Date.now();
  return NextResponse.json({ redirectUrl: `/checkout/payjustnow?ref=${ref}&amount=${total}` });
}
