const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
    orderId: String,
    userId: String,
    amount: Number,
    status: String
}, { timestamps: true });

module.exports = mongoose.model("payments", paymentSchema);
