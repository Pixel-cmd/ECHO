import { NextRequest, NextResponse } from "next/server";
import { authenticateMerchant } from "@/lib/merchant-auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
    try {
        const { shop } = await authenticateMerchant(req);

        // Find merchant ID
        const merchant = await prisma.merchant.findUnique({ where: { shop } });
        if (!merchant) {
            return new NextResponse("Merchant not found", { status: 404 });
        }

        const affiliates = await prisma.affiliate.findMany({
            where: { merchantId: merchant.id },
            orderBy: { createdAt: 'desc' },
            take: 50 // pagination later
        });

        // Serialize BigInt/Decimal if needed (Prisma Decimals usually need conversion to string/number for JSON)
        // JSON.stringify handles formatting but we prefer explicit numbers usually
        // However, Prisma return type for Decimal is Decimal.js-like object or string?
        // Usually we need to safeguard.

        return NextResponse.json(affiliates);

    } catch (error) {
        return new NextResponse("Unauthorized", { status: 401 });
    }
}
