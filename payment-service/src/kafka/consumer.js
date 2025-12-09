const kafka = require("kafka-node");
const Payment = require("../models/Payment");
const { publishPaymentCompleted } = require("./producer");

const client = new kafka.KafkaClient({ kafkaHost: process.env.KAFKA_BROKER });

const consumer = new kafka.Consumer(
    client,
    [{ topic: "order_created" }],
    { autoCommit: true }
);

consumer.on("message", async (msg) => {
    const order = JSON.parse(msg.value);

    console.log("📦 Order Received:", order);

    const payment = await Payment.create({
        orderId: order.orderId,
        userId: order.userId,
        amount: order.amount,
        status: "SUCCESS"
    });

    console.log("💰 Payment Saved");

    publishPaymentCompleted({
        orderId: order.orderId,
        status: "SUCCESS"
    });
});
