import { Worker } from "bullmq";
import { connection } from "./redis.js";

export const worker = new Worker(
    "emailQueue",
    async (job) => {
        console.log(`Processing job ${job.id} of type ${job.name}`);

        // Simulate random failure
        if (Math.random() < 0.7) {
            throw new Error("SMTP server not responding");
        }

        const { to, subject, body } = job.data.data;
        // Simulate email sending
        console.log(
            `Sending email to ${to} with subject "${subject}" and body "${body}"`
        );
        // Here you would integrate with an actual email service
    },
    {
        connection,
        concurrency: 5, // process up to 5 jobs concurrently
    }
);
