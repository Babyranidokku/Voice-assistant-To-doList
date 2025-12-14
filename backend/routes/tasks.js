const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const { protect } = require('../middleware/auth');

// Helper function to determine task category
const determineCategory = (taskDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  const taskDay = new Date(taskDate);
  taskDay.setHours(0, 0, 0, 0);
  
  if (taskDay.getTime() === today.getTime()) return 'today';
  if (taskDay.getTime() === tomorrow.getTime()) return 'tomorrow';
  if (taskDay.getTime() === yesterday.getTime()) return 'yesterday';
  return 'previous';
};

// @route   POST /api/tasks
// @desc    Create new task
router.post('/', protect, async (req, res) => {
  try {
    const { taskName, time, date } = req.body;
    
    const taskDate = date ? new Date(date) : new Date();
    const category = determineCategory(taskDate);
    
    const task = await Task.create({
      userId: req.user._id,
      taskName,
      time,
      date: taskDate,
      category
    });
    
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/tasks
// @desc    Get all tasks for user
router.get('/', protect, async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user._id }).sort({ date: -1, time: 1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/tasks/:id
// @desc    Update task
router.put('/:id', protect, async (req, res) => {
  try {
    const { taskName, time, completed, date } = req.body;
    
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    if (taskName) task.taskName = taskName;
    if (time) task.time = time;
    if (completed !== undefined) task.completed = completed;
    if (date) {
      task.date = new Date(date);
      task.category = determineCategory(task.date);
    }
    
    await task.save();
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete task
router.delete('/:id', protect, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;