const kafka = require("kafka-node");
const Inventory = require("../models/Inventory");

const client = new kafka.KafkaClient({ kafkaHost: process.env.KAFKA_BROKER });

const consumer = new kafka.Consumer(
  client,
  [{ topic: "payment-completed" }],
  { autoCommit: true }
);

consumer.on("message", async (msg) => {
    const data = JSON.parse(msg.value);

    console.log("✅ Payment Event Received:", data);

    await Inventory.create({
        productId: "P123",
        orderId: data.orderId,
        stockDeducted: true
    });

    console.log("📦 Inventory Updated");
});
