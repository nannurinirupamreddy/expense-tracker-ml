const express = require('express');
const predictRisk = require('../controllers/predict-risk.controller');

const router = express.Router();

router.post('/predict-risk', predictRisk);

module.exports = router;