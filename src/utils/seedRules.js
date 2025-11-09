const mongoose = require('mongoose');
const ActivityRule = require('../models/ActivityRule');
require('dotenv').config();

const sampleRules = [
  {
    condition: 'Sunny',
    minTemp: 20,
    maxTemp: 35,
    activitySuggestion: 'Go for a walk in the park!'
  },
  {
    condition: 'Rainy',
    minTemp: 15,
    maxTemp: 35,
    activitySuggestion: 'Watch a movie indoors.'
  },
  {
    condition: 'Clear',
    minTemp: 15,
    maxTemp: 25,
    activitySuggestion: 'Perfect weather for outdoor activities!'
  },
  {
    condition: 'Snowy',
    minTemp: -10,
    maxTemp: 5,
    activitySuggestion: 'Build a snowman or enjoy hot chocolate indoors!'
  },
  {
    condition: 'Sunny',
    minTemp: 25,
    maxTemp: 40,
    activitySuggestion: 'Great day for swimming or beach activities!'
  }
];

const seedDatabase = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/activity-suggestor';
    
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ Connected to MongoDB for seeding');
    
    // Clear existing rules
    await ActivityRule.deleteMany({});
    console.log('🗑️  Cleared existing rules');
    
    // Insert sample rules
    const insertedRules = await ActivityRule.insertMany(sampleRules);
    console.log(`✅ Inserted ${insertedRules.length} rules`);
    
    mongoose.connection.close();
    console.log('✅ Database seeding completed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

