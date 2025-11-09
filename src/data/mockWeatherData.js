const mockWeatherData = (location) => {
  const data = {
    Pune: { 
      temperature: 28, 
      windSpeed: 12, 
      humidity: 60, 
      generalCondition: "Sunny" 
    },
    Mumbai: { 
      temperature: 32, 
      windSpeed: 10, 
      humidity: 75, 
      generalCondition: "Rainy" 
    },
    Delhi: { 
      temperature: 18, 
      windSpeed: 8, 
      humidity: 50, 
      generalCondition: "Clear" 
    }
  };
  
  return data[location] || { 
    temperature: 25, 
    windSpeed: 10, 
    humidity: 55, 
    generalCondition: "Clear" 
  };
};

module.exports = mockWeatherData;

