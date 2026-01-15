import { NextRequest, NextResponse } from "next/server";
import { shopify, updatedShimSession } from "@/lib/shopify";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
    const searchParams = req.nextUrl.searchParams;
    const shop = searchParams.get("shop");
    const code = searchParams.get("code");
    const state = searchParams.get("state");

    if (!shop || !code || !state) {
        return new NextResponse("Missing parameters", { status: 400 });
    }

    // Verify state cookie
    const stateCookie = req.cookies.get("shopify_app_state")?.value;
    if (state !== stateCookie) {
        return new NextResponse("Invalid state", { status: 403 });
    }

    try {
        // Exchange code for access token
        const { session } = await shopify.auth.callback({
            rawRequest: {
                headers: Object.fromEntries(req.headers),
                url: req.url,
            } as any,
            rawResponse: {} as any, // Not used by callback but required by type usually
        });

        if (!session) {
            return new NextResponse("Session creation failed", { status: 500 });
        }

        // Store session manually if not handled by adapter (our adapter handles it via updatedShimSession if configured, but let's be explicit or ensure shopify.auth.callback calls it)
        // The adapter configured in lib/shopify uses prisma.session.upsert.
        // However, shopify.auth.callback calls loadSession/storeSession internally.
        // But since we are using 'node' adapter but passing partial req/res, we must ensure it works.

        // Better: Helper wrapper to ensure session save
        await updatedShimSession(session);

        // Create/Update Merchant Record
        if (!session.accessToken) {
            throw new Error("Missing access token");
        }

        await prisma.merchant.upsert({
            where: { shop: session.shop },
            update: {
                accessToken: session.accessToken,
                scope: session.scope || '',
                // Update other fields if needed
            },
            create: {
                shop: session.shop,
                shopifyDomain: session.shop,
                email: `merchant@${session.shop}`, // Placeholder, real email comes from GraphQL later
                accessToken: session.accessToken,
                scope: session.scope || '',
                // Default plan
                planName: "starter",
            }
        });

        // Register Webhooks
        // We can do this async or here.
        // shopify.webhooks.register({ session }); -> Requires webhook handlers setup
        // For now, we stub this or assume the library handles auto-registration if configured.
        // Config in shopify.app.toml handles some, but we often need to register explicitly via API for app-specific logic.
        await shopify.webhooks.register({ session });

        // Redirect to Embedded App URL
        const host = searchParams.get("host");
        const sanitizedHost = shopify.utils.sanitizeHost(host!); // host param from shopify

        // If host is present, redirect to app bridge URL
        // If not, redirect to shop admin
        const redirectUrl = shopify.config.isEmbeddedApp
            ? await shopify.auth.getEmbeddedAppUrl({ ...session } as any)
            : `/?shop=${session.shop}&host=${encodeURIComponent(host || "")}`;

        return NextResponse.redirect(redirectUrl);

    } catch (error) {
        console.error("OAuth callback error:", error);
        return new NextResponse("Authentication failed", { status: 500 }); // Sentry should log this
    }
}
