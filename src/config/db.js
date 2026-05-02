// Module Imports
const mongoose = require('mongoose');

// Database Connection Setup
const connectDB = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI is missing in environment variables');
        }

        const db = await mongoose.connect(process.env.MONGO_URI);
        console.log(`Database connected at host: ${db.connection.host}`);
    } catch (error) {
        console.log('Error in ConnectDB:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
