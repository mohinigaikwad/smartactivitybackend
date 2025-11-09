const express = require('express');
const router = express.Router();
const { getWeatherAndSuggestion } = require('../controllers/weatherController');

// Routes - MVC Pattern: Routes only handle routing, controllers handle business logic

// @route   GET /api/weather/:location
// @desc    Get weather data and activity suggestion for a location
router.get('/:location', getWeatherAndSuggestion);

module.exports = router;

