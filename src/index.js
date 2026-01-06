import "./worker.js";
import "./dlq-handler.js";
import "./dlq-worker.js";

console.log("All workers and handlers are initialized. Adding a sample job...");

await import("./producer.js");

console.log("Sample job enqueued. Workers remain active—press Ctrl+C to stop.");
