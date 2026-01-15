import { Queue } from 'bullmq';
import { redis } from './redis';

export const webhookQueue = new Queue('webhooks', {
    connection: redis,
    defaultJobOptions: {
        attempts: 3,
        backoff: {
            type: 'exponential',
            delay: 1000,
        },
        removeOnComplete: true,
    },
});
