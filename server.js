require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

app.use(
  '/api/upload',
  require('./routes/upload')
);

/* Routes */
app.use(
  '/api/jobcards',
  require('./routes/jobcards')
);

/* MongoDB Connection */
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('✅ MongoDB Connected');
})
.catch((err) => {
    console.error('❌ MongoDB Error:', err.message);
});

/* Test Route */
app.get('/', (req, res) => {
    res.send('EPICK Backend Running');
});

/* Start Server */
app.listen(process.env.PORT || 3000, () => {
    console.log(
      `🚀 Server running on port ${process.env.PORT || 3000}`
    );
});