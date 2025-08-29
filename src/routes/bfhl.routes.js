const express = require('express');
const router = express.Router();
const { bfhlPost } = require('../controllers/bfhl.controller');

router.post('/', bfhlPost);

module.exports = router;