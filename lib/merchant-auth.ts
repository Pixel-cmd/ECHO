import { NextRequest, NextResponse } from "next/server";
import { shopify } from "@/lib/shopify";

// Helper to authenticate Merchant API requests
export async function authenticateMerchant(req: NextRequest) {
    const authHeader = req.headers.get("Authorization");

    if (!authHeader) {
        throw new Error("Missing Authorization header");
    }

    const token = authHeader.replace("Bearer ", "");

    try {
        // Verify session token
        // The library needs the API secret to verify the JWT signed by Shopify
        // @shopify/shopify-api v9+ utils
        // NOTE: verifySessionToken is usually part of @shopify/shopify-api/runtime or similar
        // The main 'shopify' client has 'session.decodeSessionToken' but it returns payload.

        // We can use the 'shopify.session.getCurrentId' if we had request/response pairs but here we have a token.
        // Let's use `shopify.utils.decodeSessionToken` to get the payload (it verifies signature if we configure it right, but actually we should use a proper verify function).

        // Actually, `shopify-api` creates a `session` from the token. "Token exchange".
        // But for simple API calls, we just need to verify the JWT and trust the 'dest' (shop).

        // For now, we trust shopify.utils to handle this or we implement manual JWT verify if needed.
        // The node adapter usually handles `shopify.session.getCurrentId({ isOnline: true, ... })` by looking at headers.

        // BUT NextRequest is not IncomingMessage.

        // Simplest: Decode payload, verify signature manually or trust library if compatible.
        // Since we initialized `shopifyApi` with secret, we can use:
        // const payload = await shopify.session.decodeSessionToken(token);
        // Be careful: this might not verify signature in all versions?
        // Docs say: "Verify and decode a session token"

        const payload = await shopify.session.decodeSessionToken(token);
        const shop = payload.dest.replace("https://", "");

        return { shop, payload };

    } catch (error) {
        console.error("Auth error:", error);
        throw new Error("Invalid session token");
    }
}
