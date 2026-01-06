import { QueueEvents } from "bullmq";
import { connection } from "./redis.js";
import { deadLetterQueue, deadLetterQueueName } from "./dlq.js";

// Listen to events on the main email queue
export const emailQueueEvents = new QueueEvents("emailQueue", {
    connection,
});

emailQueueEvents.on("failed", async ({ jobId, failedReason }) => {
    console.log(`Job ${jobId} failed with reason: ${failedReason}`);
    // Move the failed job to the Dead Letter Queue
    await deadLetterQueue.add(deadLetterQueueName, {
        originalJobId: jobId,
        reason: failedReason,
        failedAt: new Date(),
    });
});

emailQueueEvents.on("completed", ({ jobId }) => {
    console.log(`Job ${jobId} completed successfully.`);
});