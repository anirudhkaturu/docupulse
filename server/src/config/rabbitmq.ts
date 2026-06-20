import amqp from "amqplib";
import dotenv from "dotenv";

dotenv.config();

let connection: any = null;
let channel: any = null;

async function connectQueue() {
  if (channel) return { connection, channel }; // Return existing instances if already connected

  try {
    const amqpUrl = process.env.RABBITMQ_URL || "amqp://localhost:5672";

    // 1. Establish connection
    connection = await amqp.connect(amqpUrl);

    // 2. Create channel
    channel = await connection.createChannel();

    console.log("✅ Connected to RabbitMQ successfully");

    // Handle connection closure or errors
    connection.on("error", (err: any) => {
      console.error("RabbitMQ connection error:", err);
      reconnect();
    });

    connection.on("close", () => {
      console.warn("RabbitMQ connection closed. Reconnecting...");
      reconnect();
    });

    return { connection, channel };
  } catch (error) {
    console.error("❌ Failed to connect to RabbitMQ:", error);
    throw error;
  }
}

// Simple wrapper to get the active channel safely
function getChannel() {
  if (!channel) {
    throw new Error(
      "RabbitMQ channel not initialized. Call connectQueue() first.",
    );
  }
  return channel;
}

function reconnect() {
  channel = null;
  connection = null;
  setTimeout(connectQueue, 5000); // Attempt reconnection after 5 seconds
}

export {
  connectQueue,
  getChannel,
};
