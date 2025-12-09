const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const orderRoutes = require('./src/routes/orderRoutes');
const { connectProducer } = require('./src/kafka/producer');

dotenv.config();
const app = express();

app.use(bodyParser.json());
app.use('/orders', orderRoutes);

const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

connectProducer().catch(err => console.error('Kafka connection error:', err));

app.listen(PORT, () => {
    console.log(`Order Service running on port ${PORT}`);
});
