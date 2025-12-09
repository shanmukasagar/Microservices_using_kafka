const kafka = require("kafka-node");

const client = new kafka.KafkaClient({ kafkaHost: process.env.KAFKA_BROKER });
const producer = new kafka.Producer(client);

producer.on("ready", () => {
  console.log("✅ Payment Kafka Producer Ready");
});

const publishPaymentCompleted = (event) => {
    producer.send([
        {
        topic: "payment-completed",
        messages: JSON.stringify(event)
        }
    ], (err) => {
        if (err) console.error("❌ Producer Error", err);
        else console.log("✅ payment-completed sent");
    });
};

module.exports = { publishPaymentCompleted };
