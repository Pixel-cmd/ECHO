import '@shopify/shopify-api/adapters/node';
import {
    shopifyApi,
    ApiVersion,
    Session,
    DeliveryMethod,
} from '@shopify/shopify-api';
import { prisma } from './prisma';

const isDev = process.env.NODE_ENV === 'development';

// Initialize Shopify API Client
export const shopify = shopifyApi({
    apiKey: process.env.SHOPIFY_API_KEY || 'missing_api_key',
    apiSecretKey: process.env.SHOPIFY_API_SECRET || 'missing_secret',
    scopes: process.env.SCOPES?.split(',') || [],
    hostName: (process.env.APP_URL || 'https://example.com').replace(/https:\/\//, ''),
    hostScheme: 'https',
    apiVersion: ApiVersion.January26,
    isEmbeddedApp: true,
    future: {
        lineItemBilling: true,
        customerAddressDefaultFix: true,
        unstable_newEmbeddedAuthStrategy: true,
    },
});

// Configure Webhook Topics (for registration)
const webhookHandlers: Record<string, { deliveryMethod: typeof DeliveryMethod.Http, callbackUrl: string }> = {
    ORDERS_CREATE: {
        deliveryMethod: DeliveryMethod.Http,
        callbackUrl: '/api/webhooks',
    },
    ORDERS_UPDATED: {
        deliveryMethod: DeliveryMethod.Http,
        callbackUrl: '/api/webhooks',
    },
    CUSTOMERS_CREATE: {
        deliveryMethod: DeliveryMethod.Http,
        callbackUrl: '/api/webhooks',
    },
    APP_UNINSTALLED: {
        deliveryMethod: DeliveryMethod.Http,
        callbackUrl: '/api/webhooks/lifecycle',
    },
    // GDPR Compliance (mandatory)
    CUSTOMERS_DATA_REQUEST: {
        deliveryMethod: DeliveryMethod.Http,
        callbackUrl: '/api/webhooks/compliance',
    },
    CUSTOMERS_REDACT: {
        deliveryMethod: DeliveryMethod.Http,
        callbackUrl: '/api/webhooks/compliance',
    },
    SHOP_REDACT: {
        deliveryMethod: DeliveryMethod.Http,
        callbackUrl: '/api/webhooks/compliance',
    },
};

// Register handlers
Object.entries(webhookHandlers).forEach(([topic, config]) => {
    shopify.webhooks.addHandlers({
        [topic]: {
            deliveryMethod: config.deliveryMethod,
            callbackUrl: config.callbackUrl,
            callback: async () => { }, // Handled by Next.js routes
        },
    });
});

// Custom Session Storage using Prisma
export const updatedShimSession = async (session: Session) => {
    await prisma.shopSession.upsert({
        where: { shop: session.shop },
        update: {
            accessToken: session.accessToken || '',
            scope: session.scope || '',
            expiresAt: session.expires,
            state: session.state,
            onlineAccessInfo: session.onlineAccessInfo?.toString(),
        },
        create: {
            id: session.id, // Usually 'offline_' + shop
            shop: session.shop,
            accessToken: session.accessToken || '',
            scope: session.scope || '',
            expiresAt: session.expires,
            state: session.state,
            onlineAccessInfo: session.onlineAccessInfo?.toString(),
        },
    });
    return true;
};

export const loadSession = async (id: string): Promise<Session | undefined> => {
    const sessionRecord = await prisma.shopSession.findFirst({
        where: { id },
    });

    if (!sessionRecord) {
        return undefined;
    }

    const session = new Session({
        id: sessionRecord.id,
        shop: sessionRecord.shop,
        state: sessionRecord.state || '',
        isOnline: sessionRecord.id.startsWith('online_'),
        scope: sessionRecord.scope,
        accessToken: sessionRecord.accessToken,
        expires: sessionRecord.expiresAt ? new Date(sessionRecord.expiresAt) : undefined,
        onlineAccessInfo: sessionRecord.onlineAccessInfo
            ? JSON.parse(sessionRecord.onlineAccessInfo)
            : undefined,
    });

    return session;
};

export const deleteSession = async (id: string) => {
    await prisma.shopSession.deleteMany({
        where: { id },
    });
    return true;
};
