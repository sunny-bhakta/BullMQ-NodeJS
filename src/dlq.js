import { Queue } from "bullmq";
import { connection } from "./redis.js";

export const deadLetterQueueName = "emailQueueDLQ";
export const deadLetterQueue = new Queue(deadLetterQueueName, {
    connection,
});