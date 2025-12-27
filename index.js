const express = require('express');
const connectDB = require('./config/database');
require('dotenv').config();

const app = express();

// Connect to MongoDB if URI is provided
if (process.env.MONGO_URI) {
  connectDB();
} else {
  console.log('MongoDB URI not provided, skipping connection');
}

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', require('./routes/users'));
app.use('/api/groups', require('./routes/groups'));
app.use('/api/expenses', require('./routes/expenses'));
app.use('/api/balances', require('./routes/balances'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
