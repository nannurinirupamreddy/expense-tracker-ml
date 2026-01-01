const express = require('express');
const findSimilarUsers = require('../controllers/similar-users.controller');

const router = express.Router();

router.post('/find', findSimilarUsers);

module.exports = router;

