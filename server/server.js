
const dns = require('node:dns');

// Preserve MongoDB Atlas DNS workaround.
dns.setServers(['8.8.8.8', '8.8.4.4']);

require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const taskRoutes = require('./routes/taskRoutes');

const {
    notFound,
    errorHandler
} = require('./middleware/errorMiddleware');

const app = express();

// Check required environment variables.
if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
    console.error('Missing MONGO_URI or JWT_SECRET in server/.env');
    process.exit(1);
}

// CORS configuration.
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

// General middleware.
app.use(express.json({ limit: '10kb' }));

// HOME ROUTE
app.get('/', (req, res) => {
    res.send('TaskFlow API is running!');
});

// HEALTH CHECK
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'TaskFlow backend is working!'
    });
});

// API ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);

// ERROR HANDLING
app.use(notFound);
app.use(errorHandler);

// START SERVER AFTER DATABASE CONNECTS.
const startServer = async () => {
    try {
        await connectDB();

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log('--------------------------------');
            console.log('TaskFlow backend started!');
            console.log(`Server: http://localhost:${PORT}`);
            console.log(`API: http://localhost:${PORT}/api`);
            console.log('--------------------------------');
        });

    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
