const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

async function connect() {
    await mongoose.connect(MONGODB_URI);
    console.log('CONNECTED TO DB');
}

module.exports = connect;