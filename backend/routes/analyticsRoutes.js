const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

router.post('/save-analytics', analyticsController.saveReservationAnalytics);

module.exports = router;