const express = require('express');
const router = express.Router();
const etlController = require('../controllers/etlController');

router.post('/run-etl', etlController.runETL);

module.exports = router;