import IORedis from "ioredis";
    
export const connection = new IORedis({
    host: process.env.REDIS_HOST || "localhost",
    port: parseInt(process.env.REDIS_PORT || "6379", 10),
    maxRetriesPerRequest: null, // Required by BullMQ
    enableReadyCheck: false,
});

console.log(`Connected to Redis at ${connection.options.host}:${connection.options.port}`);