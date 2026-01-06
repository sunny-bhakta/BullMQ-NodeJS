import { Worker } from "bullmq";
import { connection } from "./redis.js";
import { deadLetterQueueName } from "./dlq.js";

new Worker(
  deadLetterQueueName,
  async (job) => {
    console.log("DLQ job:", job.data);
    // store in DB, alert, or manual retry
  },
  { connection }
);