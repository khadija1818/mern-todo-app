const express = require('express');
const Todo = require('../models/Todo');
const protect = require('../middleware/authMiddleware');

const router = express.Router();

// Get all todos of logged-in user
router.get('/', protect, async (req, res) => {
  const todos = await Todo.find({ user: req.user }).sort({ createdAt: -1 });
  res.json(todos);
});

// Add todo
router.post('/', protect, async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: 'Text is required' });

  const todo = await Todo.create({ user: req.user, text });
  res.status(201).json(todo);
});

// Update todo
router.put('/:id', protect, async (req, res) => {
  const todo = await Todo.findOneAndUpdate(
    { _id: req.params.id, user: req.user },
    { text: req.body.text },
    { new: true }
  );
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json(todo);
});

// Delete single todo
router.delete('/:id', protect, async (req, res) => {
  const todo = await Todo.findOneAndDelete({ _id: req.params.id, user: req.user });
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.json({ id: req.params.id });
});

// Clear all todos of logged-in user
router.delete('/', protect, async (req, res) => {
  await Todo.deleteMany({ user: req.user });
  res.json({ message: 'All todos cleared' });
});

module.exports = router;