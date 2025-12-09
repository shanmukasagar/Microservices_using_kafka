const mongoose = require("mongoose");

const inventorySchema = new mongoose.Schema({
  productId: String,
  orderId: String,
  stockDeducted: Boolean
}, { timestamps: true });

module.exports = mongoose.model("inventories", inventorySchema);
