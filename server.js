require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/Db');
const authRoutes = require('./src/routes/auth');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api/auth', authRoutes);

//  reset password page
app.get('/reset-password', (req, res) => {
    res.sendFile(__dirname + '/public/reset-password.html');
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});