const express = require('express');
const router = express.Router();
const {
  getAllRules,
  getRuleById,
  createRule,
  updateRule,
  deleteRule
} = require('../controllers/rulesController');

// Routes - MVC Pattern: Routes only handle routing, controllers handle business logic

// @route   GET /api/rules
// @desc    Get all activity rules
router.get('/', getAllRules);

// @route   GET /api/rules/:id
// @desc    Get single activity rule by ID
router.get('/:id', getRuleById);

// @route   POST /api/rules
// @desc    Create new activity rule
router.post('/', createRule);

// @route   PUT /api/rules/:id
// @desc    Update activity rule
router.put('/:id', updateRule);

// @route   DELETE /api/rules/:id
// @desc    Delete activity rule
router.delete('/:id', deleteRule);

module.exports = router;

