const ActivityRule = require('../models/ActivityRule');

// @desc    Get all activity rules
// @route   GET /api/rules
// @access  Public
const getAllRules = async (req, res) => {
  try {
    const rules = await ActivityRule.find({});
    res.status(200).json({
      success: true,
      count: rules.length,
      data: rules
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get single activity rule by ID
// @route   GET /api/rules/:id
// @access  Public
const getRuleById = async (req, res) => {
  try {
    const rule = await ActivityRule.findById(req.params.id);
    
    if (!rule) {
      return res.status(404).json({
        success: false,
        error: 'Rule not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: rule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Create new activity rule
// @route   POST /api/rules
// @access  Public
const createRule = async (req, res) => {
  try {
    const { condition, minTemp, maxTemp, activitySuggestion } = req.body;
    
    // Validation
    if (!condition || minTemp === undefined || maxTemp === undefined || !activitySuggestion) {
      return res.status(400).json({
        success: false,
        error: 'All fields are required: condition, minTemp, maxTemp, activitySuggestion'
      });
    }

    // Create rule
    const rule = new ActivityRule({
      condition,
      minTemp,
      maxTemp,
      activitySuggestion
    });

    const savedRule = await rule.save();
    
    res.status(201).json({
      success: true,
      data: savedRule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Update activity rule
// @route   PUT /api/rules/:id
// @access  Public
const updateRule = async (req, res) => {
  try {
    const { condition, minTemp, maxTemp, activitySuggestion } = req.body;
    
    const rule = await ActivityRule.findByIdAndUpdate(
      req.params.id,
      { condition, minTemp, maxTemp, activitySuggestion },
      { new: true, runValidators: true }
    );

    if (!rule) {
      return res.status(404).json({
        success: false,
        error: 'Rule not found'
      });
    }

    res.status(200).json({
      success: true,
      data: rule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Delete activity rule
// @route   DELETE /api/rules/:id
// @access  Public
const deleteRule = async (req, res) => {
  try {
    const rule = await ActivityRule.findByIdAndDelete(req.params.id);
    
    if (!rule) {
      return res.status(404).json({
        success: false,
        error: 'Rule not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Rule deleted successfully',
      data: rule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = {
  getAllRules,
  getRuleById,
  createRule,
  updateRule,
  deleteRule
};

