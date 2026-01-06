import { Queue } from "bullmq";
import { connection } from "./redis.js";

export const emailQueue = new Queue("emailQueue", {
    connection,
});

await emailQueue.add(
    "sendEmail",
    {
        data: {
            to: "user@example.com",
            subject: "Welcome!",
            body: "Thanks for joining our platform.",
        },
    },
    {
        attempts: 3, // retry 3 times with exponential backoff
        backoff: {
            type: "exponential",
            delay: 5000, // 2s, 4s, 8s
        },
        removeOnComplete: true,
        removeOnFail: false, // keep failed jobs (DLQ behavior)
    }
);