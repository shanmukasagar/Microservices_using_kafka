const { Kafka, Partitioners } = require('kafkajs');
const dotenv = require('dotenv');

dotenv.config();

// Initialize Kafka client
const kafka = new Kafka({
    clientId: 'order-service',
    brokers: [process.env.KAFKA_BROKER]
});

// Create producer with legacy partitioner to silence the warning
const producer = kafka.producer({
    createPartitioner: Partitioners.LegacyPartitioner
});

// Connect producer
const connectProducer = async () => {
    await producer.connect();
    console.log('Kafka producer connected');
};

// Publish order events
const publishOrderEvent = async (order) => {
    await producer.send({
        topic: process.env.ORDER_TOPIC,
        messages: [
            { value: JSON.stringify(order) }
        ]
    });
};

module.exports = { connectProducer, publishOrderEvent };
