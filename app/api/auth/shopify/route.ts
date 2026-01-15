import { NextRequest, NextResponse } from "next/server";
import { shopify } from "@/lib/shopify";
import crypto from "crypto";

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;
    const shop = searchParams.get("shop");

    if (!shop) {
        return new NextResponse("Missing shop parameter", { status: 400 });
    }

    // Validate shop domain
    const cleanShop = shopify.utils.sanitizeShop(shop, true);
    if (!cleanShop) {
        return new NextResponse("Invalid shop parameter", { status: 400 });
    }

    try {
        const state = crypto.randomBytes(16).toString('hex');

        // Manual OAuth URL construction to bypass library adapter issues
        const scopes = process.env.SCOPES || 'read_products';
        const redirectUri = `${process.env.APP_URL}/api/auth/callback`;
        const clientId = process.env.SHOPIFY_API_KEY;

        const redirectUrl = `https://${cleanShop}/admin/oauth/authorize?client_id=${clientId}&scope=${scopes}&redirect_uri=${redirectUri}&state=${state}&grant_options[]=${''}`;


        const response = NextResponse.redirect(redirectUrl);

        // Securely set the state cookie for verification in callback
        response.cookies.set("shopify_app_state", state, {
            path: "/",
            maxAge: 60 * 5, // 5 minutes
            sameSite: "lax",
            secure: true,
        });

        return response;

    } catch (error) {
        console.error("OAuth begin error:", error);
        return new NextResponse("OAuth initiation failed", { status: 500 });
    }
}
