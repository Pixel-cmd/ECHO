import { prisma } from './prisma';
// import { sendEmail } from './email'; // Will implement later

// Mock email function for now to avoid breaking changes
const sendEmail = async (params: any) => {
    console.log('Sending email:', params);
};

export const handleOrderCreate = async (shop: string, orderData: any) => {
    console.log(`Processing order ${orderData.id} for shop ${shop}`);

    const merchant = await prisma.merchant.findUnique({ where: { shop } });
    if (!merchant) {
        console.error(`Merchant not found for shop ${shop}`);
        return;
    }

    // 1. Extract attribution
    const discountCodes = orderData.discount_codes || [];
    const discountCode = discountCodes.length > 0 ? discountCodes[0].code : null;

    const noteAttributes = orderData.note_attributes || [];
    const refParam = noteAttributes.find((attr: any) => attr.name === 'ref')?.value;

    let affiliate = null;

    // Try discount code
    if (discountCode) {
        affiliate = await prisma.affiliate.findFirst({
            where: {
                merchantId: merchant.id,
                discountCode,
                status: 'active',
            },
        });
    }

    // Try referral code
    if (!affiliate && refParam) {
        affiliate = await prisma.affiliate.findFirst({
            where: {
                merchantId: merchant.id,
                referralCode: refParam,
                status: 'active',
            },
        });
    }

    if (!affiliate) {
        console.log('No affiliate attribution for order', orderData.id);
        return;
    }

    // 2. Calculate commission
    const orderTotal = parseFloat(orderData.total_price);
    const commissionRate = Number(affiliate.commissionRate);
    const commissionAmount = orderTotal * commissionRate;

    // 3. Create commission
    const commission = await prisma.commission.create({
        data: {
            affiliateId: affiliate.id,
            merchantId: merchant.id,
            orderId: orderData.id.toString(),
            orderNumber: orderData.order_number.toString(),
            orderTotal,
            commissionRate,
            commissionAmount,
            customerId: orderData.customer?.id?.toString(),
            customerEmail: orderData.customer?.email,
            status: 'pending', // Awaiting approval/fulfillment
        },
    });

    // 4. Update affiliate stats
    await prisma.affiliate.update({
        where: { id: affiliate.id },
        data: {
            totalSales: { increment: orderTotal },
            totalCommission: { increment: commissionAmount },
            orderCount: { increment: 1 },
            lastActiveAt: new Date(),
        },
    });

    console.log(`Commission created: ${commission.id} for affiliate ${affiliate.email}`);

    // 5. Send notification
    await sendEmail({
        to: affiliate.email,
        subject: `New sale! You earned $${commissionAmount.toFixed(2)}`,
        template: 'sale-notification',
        data: {
            affiliateName: affiliate.firstName || 'there',
            orderNumber: orderData.order_number,
            commissionAmount: commissionAmount.toFixed(2),
            currency: orderData.currency,
            merchantName: merchant.shopifyDomain,
        },
    });
};

export const handleOrderUpdate = async (shop: string, orderData: any) => {
    // Check for refunds or cancellations to update commissions
    // For MVP we log it
    console.log('Order updated:', orderData.id);
}

export const handleCustomerCreate = async (shop: string, customerData: any) => {
    const merchant = await prisma.merchant.findUnique({ where: { shop } });
    if (!merchant || !merchant.autoEnrollCustomers) return;

    const email = customerData.email;
    const firstName = customerData.first_name || '';
    const lastName = customerData.last_name || '';

    // Check if already an affiliate
    const existing = await prisma.affiliate.findFirst({
        where: {
            merchantId: merchant.id,
            email,
        },
    });

    if (existing) return; // Already enrolled

    // Generate unique referral code
    const referralCode = await generateUniqueCode(firstName, lastName);

    // Create affiliate
    const affiliate = await prisma.affiliate.create({
        data: {
            merchantId: merchant.id,
            shopifyCustomerId: customerData.id.toString(),
            email,
            firstName,
            lastName,
            referralCode,
            referralLink: `https://${shop}/?ref=${referralCode}`,
            commissionRate: merchant.defaultCommissionRate,
            status: merchant.requireApproval ? 'pending' : 'active',
        },
    });

    console.log(`Affiliate auto-enrolled: ${affiliate.email}`);

    // Send welcome email
    await sendEmail({
        to: email,
        subject: `Welcome to the ${merchant.shopifyDomain} Affiliate Program!`,
        template: 'affiliate-welcome',
        data: {
            affiliateName: firstName,
            referralCode,
            referralLink: affiliate.referralLink,
            commissionRate: (Number(affiliate.commissionRate) * 100).toFixed(0),
            merchantName: merchant.shopifyDomain,
        },
    });
};

export const handleAppUninstalled = async (shop: string) => {
    await prisma.merchant.update({
        where: { shop },
        data: {
            subscriptionStatus: 'cancelled',
            uninstalledAt: new Date(),
        }
    });
    // Optional: Delete session
    await prisma.shopSession.deleteMany({ where: { shop } });
};

// Helper: Generate Unique Code
async function generateUniqueCode(firstName?: string, lastName?: string): Promise<string> {
    const cleanFirst = (firstName || 'USER').replace(/[^a-zA-Z]/g, '').substr(0, 4);
    const cleanLast = (lastName || '').replace(/[^a-zA-Z]/g, '').substr(0, 1);
    const suffix = Math.random().toString(36).slice(2, 6);

    const base = `${cleanFirst}${cleanLast}${suffix}`.toUpperCase();

    // Check uniqueness
    const existing = await prisma.affiliate.findFirst({ // findFirst because referralCode is unique but we want to check global or per merchant? Schema says unique globablly for simplicity? No, unique per merchant typically but schema has @unique on referralCode. Wait, schema says `referralCode String @unique`. So global uniqueness.
        where: { referralCode: base },
    });

    return existing ? generateUniqueCode(firstName, lastName) : base;
}
