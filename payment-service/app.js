require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
require("./src/kafka/consumer");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Payment DB Connected"))
    .catch(err => console.error("❌ DB Error:", err));

app.listen(process.env.PORT, () => {
    console.log(`✅ Payment Service running on port ${process.env.PORT}`);
});
