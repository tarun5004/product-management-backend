// Module Imports
const dotenv = require('dotenv');
const app = require('./src/app');
const connectDB = require('./src/config/db');

// Environment Setup
dotenv.config();

// Server Setup
const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
