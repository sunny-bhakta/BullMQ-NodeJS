# BullMQ Tutorial

BullMQ is a Redis-backed job queue for Node.js that runs background jobs reliably and at scale.

## What BullMQ Is Used For

BullMQ lets you:

- Run background tasks (emails, image processing, reports)
- Schedule delayed and repeatable jobs
- Process jobs across multiple workers
- Handle retries, backoff, and failures

It is widely used in production systems.

## Core Components

| Component   | Purpose                          |
|-------------|----------------------------------|
| Queue       | Where jobs are added             |
| Worker      | Processes jobs                   |
| Job         | A unit of work                   |
| Redis       | Storage and coordination layer   |
| QueueEvents | Listens to job lifecycle events  |

## Key Features

- ✅ Retries
- ✅ Rate limiting
- ✅ Delayed jobs
- ✅ Repeatable (cron) jobs
- ✅ Concurrency control
- ✅ Job priorities
- ✅ Backoff strategies
- ✅ Dead-letter queue (DLQ) pattern

### Example Job Definition

```ts
await queue.add(
  "task",
  { id: 1 },
  {
    attempts: 3,
    backoff: { type: "exponential", delay: 2000 }
  }
);
```

## BullMQ vs RabbitMQ

| BullMQ (Redis)              | RabbitMQ (AMQP)              |
|-----------------------------|------------------------------|
| Redis-based                 | AMQP broker                  |
| Purpose-built job queue     | General-purpose message bus  |
| Excels at background jobs   | Excels at messaging patterns |
| Simpler to set up           | Typically more complex       |

## When to Use BullMQ

- Background jobs
- Async task processing
- Scheduled tasks
- Node.js–centric systems

## When Not to Use BullMQ

- Cross-language messaging requirements
- Event streaming workloads
- Extremely large message payloads
- Environments without Redis

## Production Best Practices

- Use a dedicated Redis instance for BullMQ
- Enable Redis persistence (AOF)
- Monitor queues with tools like `bull-board`
- Ensure graceful worker shutdown
- Design jobs to be idempotent


BullMQ doesn’t have a built-in DLQ like RabbitMQ, but failed jobs after max retries act as a DLQ and can be moved to a separate queue.