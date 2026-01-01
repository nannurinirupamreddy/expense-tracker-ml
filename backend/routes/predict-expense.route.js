const express = require('express');
const predictExpense = require('../controllers/predict-expense.controller');

const router = express.Router();

router.post('/predict-expense', predictExpense);

module.exports = router;