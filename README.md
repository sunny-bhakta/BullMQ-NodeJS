## BullMQ Node.js Example
Check out the full tutorial here: [BullMQ Node.js Tutorial](docs/TUTORIAL.md)
### 1️⃣ Install Dependencies

```bash
npm install bullmq ioredis
```

Ensure Redis is running on `localhost:6379`.

---

### 2️⃣ Implementation


```js
import { Queue, Worker, QueueEvents } from "bullmq";
import IORedis from "ioredis";

/* ------------------ Redis connection ------------------ */
const connection = new IORedis({
    host: "localhost",
    port: 6379,
});

/* ------------------ Queues ------------------ */
const MAIN_QUEUE = "email-queue";
const DLQ_QUEUE = "email-dlq";

const emailQueue = new Queue(MAIN_QUEUE, { connection });
const deadLetterQueue = new Queue(DLQ_QUEUE, { connection });

/* ------------------ Main Worker ------------------ */
const worker = new Worker(
    MAIN_QUEUE,
    async (job) => {
        console.log(`➡️ Processing job ${job.id}`);

        // Simulate failure
        if (Math.random() < 0.7) {
            throw new Error("SMTP server not responding");
        }

        console.log(`✅ Email sent to ${job.data.to}`);
    },
    {
        connection,
        concurrency: 3,
    }
);

worker.on("failed", (job, err) => {
    console.log(
        `❌ Job ${job.id} failed (attempt ${job.attemptsMade}): ${err.message}`
    );
});

/* ------------------ Queue Events (DLQ handler) ------------------ */
const queueEvents = new QueueEvents(MAIN_QUEUE, { connection });

queueEvents.on("failed", async ({ jobId, failedReason }) => {
    console.log(`☠️ Job ${jobId} permanently failed → DLQ`);

    await deadLetterQueue.add("dead-email", {
        originalJobId: jobId,
        reason: failedReason,
        failedAt: new Date(),
    });
});

/* ------------------ DLQ Worker ------------------ */
const dlqWorker = new Worker(
    DLQ_QUEUE,
    async (job) => {
        console.log("📦 DLQ job received:", job.data);
        // store in DB, alert, or manual retry
    },
    { connection }
);

/* ------------------ Producer ------------------ */
async function produceJob() {
    await emailQueue.add(
        "send-email",
        { to: "user@example.com" },
        {
            attempts: 3,
            backoff: {
                type: "exponential",
                delay: 2000,
            },
            removeOnComplete: true,
            removeOnFail: false,
        }
    );

    console.log("📨 Job added to queue");
}

produceJob();

/* ------------------ Graceful shutdown ------------------ */
process.on("SIGINT", async () => {
    console.log("\nShutting down...");
    await worker.close();
    await dlqWorker.close();
    await emailQueue.close();
    await deadLetterQueue.close();
    await connection.quit();
    process.exit(0);
});
```

---

### 3️⃣ Run It

```bash
node index.js
```

---

### Example Output

```
📨 Job added to queue
➡️ Processing job 1
❌ Job 1 failed (attempt 1)
➡️ Processing job 1
❌ Job 1 failed (attempt 2)
➡️ Processing job 1
☠️ Job 1 permanently failed → DLQ
📦 DLQ job received: { originalJobId: '1', reason: 'SMTP server not responding' }
```