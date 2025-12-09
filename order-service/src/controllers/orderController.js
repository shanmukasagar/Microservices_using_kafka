const Order = require('../models/orderModel');
const { publishOrderEvent } = require('../kafka/producer');

const createOrder = async (req, res) => {
    try {
        const { userId, items } = req.body;

        const totalAmount = items.reduce((sum, item) => {
            const price = Number(item.price);
            const qty = Number(item.qty);
            return sum + (price * qty);
        }, 0);

        const order = new Order({
            userId,
            items,
            totalAmount
        });

        const savedOrder = await order.save();

        // Publish order to Kafka
        await publishOrderEvent(savedOrder);

        res.status(201).json({ message: 'Order created', order: savedOrder });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Something went wrong' });
    }
};

module.exports = { createOrder };
