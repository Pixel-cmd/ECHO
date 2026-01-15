import { Worker } from 'bullmq';
import { redis } from '../lib/redis';
import {
    handleOrderCreate,
    handleOrderUpdate,
    handleCustomerCreate,
    handleAppUninstalled
} from '../lib/webhook-handlers';
import { prisma } from '../lib/prisma'; // Ensure prisma connects

console.log('Starting Webhook Processor...');

const worker = new Worker('webhooks', async (job) => {
    const { topic, shop, payload, webhookId } = job.data;
    console.log(`Processing job ${job.id}: ${topic} for ${shop}`);

    try {
        switch (topic) {
            case 'orders/create':
                await handleOrderCreate(shop, payload);
                break;
            case 'orders/updated':
                await handleOrderUpdate(shop, payload);
                break;
            case 'customers/create':
                await handleCustomerCreate(shop, payload);
                break;
            case 'app/uninstalled':
                await handleAppUninstalled(shop);
                break;
            default:
                console.log(`Unknown topic: ${topic}`);
        }

        // Mark as processed in DB log
        await prisma.webhookLog.update({
            where: { webhookId },
            data: { processed: true, processedAt: new Date() }
        }).catch((e: unknown) => console.error("Failed to update webhook log:", e));

    } catch (error) {
        console.error(`Job failed for ${topic}:`, error);

        // Log error
        await prisma.webhookLog.update({
            where: { webhookId },
            data: { error: String(error) }
        }).catch((e: unknown) => console.error("Failed to update webhook log error:", e));

        throw error; // Trigger retry
    }
}, {
    connection: redis,
    concurrency: 5,
});

worker.on('completed', (job) => {
    console.log(`Job ${job.id} completed!`);
});

worker.on('failed', (job, err) => {
    console.log(`Job ${job?.id} failed with ${err.message}`);
});
