import { NextRequest, NextResponse } from "next/server";
import { shopify } from "@/lib/shopify";
import { webhookQueue } from "@/lib/queue";
import crypto from 'crypto';

export async function POST(req: NextRequest) {
    try {
        const rawBody = await req.text();
        const topic = req.headers.get("x-shopify-topic") || "unknown";
        const shop = req.headers.get("x-shopify-shop-domain");
        const hmac = req.headers.get("x-shopify-hmac-sha256");
        const webhookId = req.headers.get("x-shopify-webhook-id");

        if (!shop || !hmac || !webhookId) {
            return new NextResponse("Missing headers", { status: 401 });
        }

        // Verify HMAC
        const generatedHash = crypto
            .createHmac("sha256", process.env.SHOPIFY_API_SECRET!)
            .update(rawBody, "utf8")
            .digest("base64");

        if (generatedHash !== hmac) {
            console.error(`Webhook verification failed for topic ${topic} from ${shop}`);
            return new NextResponse("Forbidden", { status: 401 });
        }

        // Queue for processing
        await webhookQueue.add(topic, {
            shop,
            topic,
            webhookId,
            payload: JSON.parse(rawBody),
        });

        console.log(`Webhook queued: ${topic} for ${shop} (ID: ${webhookId})`);

        return new NextResponse("OK", { status: 200 });

    } catch (error) {
        console.error("Webhook handling error:", error);
        return new NextResponse("Internal Server Error", { status: 500 });
    }
}
