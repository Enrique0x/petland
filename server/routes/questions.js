const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { protect } = require('../middleware/auth');
const Question = require('../models/Question');

/**
 * @route   GET /api/questions/category/:categoryId
 * @desc    Get all questions for a specific category (chronological order)
 * @access  Private
 */
router.get('/category/:categoryId', protect, async (req, res) => {
  try {
    const questions = await Question.find({ category: req.params.categoryId })
      .populate('author', 'username')
      .populate('answers.author', 'username')
      .sort({ createdAt: -1 });

    res.json(questions);
  } catch (error) {
    console.error('Get questions error:', error.message);
    res.status(500).json({ message: 'Server error fetching questions' });
  }
});

/**
 * @route   GET /api/questions/:id
 * @desc    Get a single question by ID
 * @access  Private
 */
router.get('/:id', protect, async (req, res) => {
  try {
    const question = await Question.findById(req.params.id)
      .populate('author', 'username')
      .populate('answers.author', 'username')
      .populate('category', 'name');

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json(question);
  } catch (error) {
    console.error('Get question error:', error.message);
    res.status(500).json({ message: 'Server error fetching question' });
  }
});

/**
 * @route   POST /api/questions
 * @desc    Create a new question
 * @access  Private
 */
router.post(
  '/',
  protect,
  [
    body('title')
      .trim()
      .isLength({ min: 5, max: 200 })
      .withMessage('Title must be between 5 and 200 characters'),
    body('body')
      .trim()
      .isLength({ min: 10 })
      .withMessage('Question body must be at least 10 characters'),
    body('category').notEmpty().withMessage('Category is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const question = await Question.create({
        title: req.body.title,
        body: req.body.body,
        category: req.body.category,
        author: req.user._id,
      });

      const populated = await question.populate('author', 'username');
      res.status(201).json(populated);
    } catch (error) {
      console.error('Create question error:', error.message);
      res.status(500).json({ message: 'Server error creating question' });
    }
  }
);

/**
 * @route   POST /api/questions/:id/answers
 * @desc    Add an answer to a question
 * @access  Private
 */
router.post(
  '/:id/answers',
  protect,
  [
    body('body')
      .trim()
      .isLength({ min: 2 })
      .withMessage('Answer must be at least 2 characters'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const question = await Question.findById(req.params.id);

      if (!question) {
        return res.status(404).json({ message: 'Question not found' });
      }

      question.answers.push({
        body: req.body.body,
        author: req.user._id,
      });

      await question.save();

      const updated = await Question.findById(req.params.id)
        .populate('author', 'username')
        .populate('answers.author', 'username');

      res.status(201).json(updated);
    } catch (error) {
      console.error('Add answer error:', error.message);
      res.status(500).json({ message: 'Server error adding answer' });
    }
  }
);

module.exports = router;
