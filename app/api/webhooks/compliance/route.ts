import { NextRequest, NextResponse } from "next/server";
import crypto from 'crypto';
import { prisma } from "@/lib/prisma";

// Helper to verify HMAC
function verifyHmac(req: NextRequest, rawBody: string) {
    const hmac = req.headers.get("x-shopify-hmac-sha256");
    const secret = process.env.SHOPIFY_API_SECRET!;
    const hash = crypto.createHmac("sha256", secret).update(rawBody).digest("base64");
    return hash === hmac;
}

export async function POST(req: NextRequest) {
    const topic = req.headers.get("x-shopify-topic");
    const shop = req.headers.get("x-shopify-shop-domain");

    // Note: Request body verification for GDPR is tricky in Next.js if we use req.json() first.
    // We need text for HMAC.
    const rawBody = await req.text();

    // 1. Verify Request
    if (!verifyHmac(req, rawBody)) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const payload = JSON.parse(rawBody);

    console.log(`Received GDPR request: ${topic} for ${shop}`);

    try {
        switch (topic) {
            case 'customers/data_request':
                await handleDataRequest(shop!, payload);
                break;
            case 'customers/redact':
                await handleCustomerRedact(shop!, payload);
                break;
            case 'shop/redact':
                await handleShopRedact(shop!, payload);
                break;
            default:
                console.log('Unknown compliance topic');
        }

        return new NextResponse("OK", { status: 200 });
    } catch (error) {
        console.error("GDPR handler error:", error);
        return new NextResponse("Error", { status: 500 });
    }
}

async function handleDataRequest(shop: string, payload: any) {
    const customerId = payload.customer.id;
    const email = payload.customer.email;

    // Send payload to merchant or return data if we have an automated way to respond to Shopify (usually email is required)
    // For MVP, we log it. In production, this should email the merchant with the JSON dump.

    // Fetch data
    const merchant = await prisma.merchant.findUnique({ where: { shop } });
    if (!merchant) return;

    const affiliate = await prisma.affiliate.findFirst({
        where: { merchantId: merchant.id, email },
        include: { commissions: true, payouts: true }
    });

    // In a real app, you'd send this data to the requestor via email or Shopify's payload structure if applicable.
    console.log("Collected data for request:", affiliate);
}

async function handleCustomerRedact(shop: string, payload: any) {
    const email = payload.customer.email;
    const merchant = await prisma.merchant.findUnique({ where: { shop } });

    if (merchant) {
        await prisma.affiliate.deleteMany({
            where: { merchantId: merchant.id, email }
        });
    }
}

async function handleShopRedact(shop: string, payload: any) {
    // Delete all data for shop
    // 48 hours to process
    const merchant = await prisma.merchant.findUnique({ where: { shop } });
    if (merchant) {
        await prisma.merchant.delete({ where: { id: merchant.id } });
    }
}
