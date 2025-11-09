const mockWeatherData = require('../data/mockWeatherData');
const ActivityRule = require('../models/ActivityRule');

// @desc    Get weather data and activity suggestion for a location
// @route   GET /api/weather/:location
// @access  Public
const getWeatherAndSuggestion = async (req, res) => {
  try {
    const location = req.params.location;
    
    // Validate location
    if (!location || location.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Location parameter is required'
      });
    }
    
    // Fetch mock weather data (Model/Data layer)
    const weatherData = mockWeatherData(location);
    
    // Fetch all rules from MongoDB (Model layer)
    const rules = await ActivityRule.find({});
    
    // Business logic: Find matching rule based on condition and temperature range
    let suggestion = "No specific activity suggestion available.";
    
    for (const rule of rules) {
      // Check if condition matches (case-insensitive)
      const conditionMatch = rule.condition.toLowerCase() === weatherData.generalCondition.toLowerCase();
      
      // Check if temperature is within range
      const tempMatch = weatherData.temperature >= rule.minTemp && weatherData.temperature <= rule.maxTemp;
      
      if (conditionMatch && tempMatch) {
        suggestion = rule.activitySuggestion;
        break; // First match wins
      }
    }
    
    // Return response with weather data and suggestion
    res.status(200).json({
      success: true,
      data: {
        location: location,
        temperature: weatherData.temperature,
        humidity: weatherData.humidity,
        windSpeed: weatherData.windSpeed,
        generalCondition: weatherData.generalCondition,
        suggestion: suggestion
      }
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = {
  getWeatherAndSuggestion
};

