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

        // Parallel fetch stats
        const [
            totalAffiliates,
            activeAffiliates,
            pendingAffiliates,
            totalCommissions,
            pendingCommissions,
            totalSales
        ] = await Promise.all([
            prisma.affiliate.count({ where: { merchantId: merchant.id } }),
            prisma.affiliate.count({ where: { merchantId: merchant.id, status: 'active' } }),
            prisma.affiliate.count({ where: { merchantId: merchant.id, status: 'pending' } }),
            prisma.commission.aggregate({
                where: { merchantId: merchant.id },
                _sum: { commissionAmount: true },
            }),
            prisma.commission.count({
                where: { merchantId: merchant.id, status: 'pending' },
            }),
            prisma.commission.aggregate({
                where: { merchantId: merchant.id },
                _sum: { orderTotal: true },
            })
        ]);

        return NextResponse.json({
            totalAffiliates,
            activeAffiliates,
            pendingAffiliates,
            totalCommissions: totalCommissions._sum.commissionAmount || 0,
            pendingCommissions,
            totalSales: totalSales._sum.orderTotal || 0,
        });

    } catch (error) {
        return new NextResponse("Unauthorized", { status: 401 });
    }
}
