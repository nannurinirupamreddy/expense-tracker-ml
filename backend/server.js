const express = require('express');
const connect = require('./utils/db');
const dotenv = require('dotenv');
const cors = require('cors');
const predictExpenseRouter = require('./routes/predict-expense.route');
const predictRiskRouter = require('./routes/predict-risk.route');
const similarUsersRouter = require('./routes/similar-users.route');

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/expenses/', predictExpenseRouter);
app.use('/api/risk/', predictRiskRouter);
app.use('/api/similar-users/', similarUsersRouter);

app.listen(PORT, () => {
    connect();
    console.log(`Listening on port ${PORT}`);
})