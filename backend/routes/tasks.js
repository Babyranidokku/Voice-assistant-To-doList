const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const { protect } = require('../middleware/auth');

// Helper function to determine task category based on date
const determineCategory = (taskDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  const taskDay = new Date(taskDate);
  taskDay.setHours(0, 0, 0, 0);
  
  const todayTime = today.getTime();
  const tomorrowTime = tomorrow.getTime();
  const yesterdayTime = yesterday.getTime();
  const taskTime = taskDay.getTime();
  
  if (taskTime === todayTime) return 'today';
  if (taskTime === tomorrowTime) return 'tomorrow';
  if (taskTime === yesterdayTime) return 'yesterday';
  if (taskTime < yesterdayTime) return 'previous';
  
  return 'previous';
};

// Helper function to parse date from voice command
const parseDateFromCommand = (command) => {
  const lowerCommand = command.toLowerCase();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (lowerCommand.includes('tomorrow')) {
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return { date: tomorrow, keyword: 'tomorrow' };
  }
  
  if (lowerCommand.includes('yesterday')) {
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return { date: yesterday, keyword: 'yesterday' };
  }
  
  return { date: today, keyword: 'today' };
};

// Helper function to find task by name and date context
const findTaskByNameAndDate = async (userId, taskName, dateKeyword) => {
  const normalizedTaskName = taskName.toLowerCase().trim();
  const dateInfo = parseDateFromCommand(dateKeyword || 'today');
  const category = determineCategory(dateInfo.date);
  
  // Find all tasks for user
  const userTasks = await Task.find({ userId });
  
  // Filter by task name (partial match) and category
  const matchedTasks = userTasks.filter(task => {
    const taskNameMatch = task.taskName.toLowerCase().includes(normalizedTaskName);
    const categoryMatch = task.category === category;
    return taskNameMatch && categoryMatch;
  });
  
  return matchedTasks.length > 0 ? matchedTasks[0] : null;
};

// @route   POST /api/tasks
// @desc    Create new task
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { taskName, time, date, command } = req.body;
    
    if (!taskName || !time) {
      return res.status(400).json({ 
        success: false,
        message: 'Task name and time are required' 
      });
    }

    let taskDate;
    
    if (date) {
      taskDate = new Date(date);
    } else if (command) {
      const dateInfo = parseDateFromCommand(command);
      taskDate = dateInfo.date;
    } else {
      taskDate = new Date();
      taskDate.setHours(0, 0, 0, 0);
    }
    
    const category = determineCategory(taskDate);
    
    const task = await Task.create({
      userId: req.user._id,
      taskName: taskName.trim(),
      time: time.trim(),
      date: taskDate,
      category,
      completed: false
    });
    
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task
    });

  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error creating task',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// @route   GET /api/tasks
// @desc    Get all tasks for user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    // Get all tasks and update categories based on current date
    const tasks = await Task.find({ userId: req.user._id });
    
    // Update categories for all tasks based on current date
    for (let task of tasks) {
      const newCategory = determineCategory(task.date);
      if (task.category !== newCategory) {
        task.category = newCategory;
        await task.save();
      }
    }
    
    // Fetch updated tasks
    const updatedTasks = await Task.find({ userId: req.user._id }).sort({ date: -1, createdAt: -1 });
    
    res.json({
      success: true,
      count: updatedTasks.length,
      tasks: updatedTasks
    });

  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error fetching tasks' 
    });
  }
});

// @route   PUT /api/tasks/:id
// @desc    Update task
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const { taskName, time, completed, date } = req.body;
    
    const task = await Task.findOne({ 
      _id: req.params.id, 
      userId: req.user._id 
    });
    
    if (!task) {
      return res.status(404).json({ 
        success: false,
        message: 'Task not found' 
      });
    }
    
    if (taskName !== undefined) task.taskName = taskName.trim();
    if (time !== undefined) task.time = time.trim();
    if (completed !== undefined) task.completed = completed;
    
    if (date !== undefined) {
      const newDate = new Date(date);
      task.date = newDate;
      task.category = determineCategory(newDate);
    }
    
    await task.save();
    
    res.json({
      success: true,
      message: 'Task updated successfully',
      task
    });

  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error updating task' 
    });
  }
});

// @route   POST /api/tasks/voice-complete
// @desc    Complete task by voice (with date context)
// @access  Private
router.post('/voice-complete', protect, async (req, res) => {
  try {
    const { taskName, dateKeyword } = req.body;
    
    if (!taskName) {
      return res.status(400).json({
        success: false,
        message: 'Task name is required'
      });
    }
    
    const task = await findTaskByNameAndDate(req.user._id, taskName, dateKeyword);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task "${taskName}" not found for ${dateKeyword || 'today'}. Please check the task name and date.`
      });
    }
    
    task.completed = !task.completed;
    await task.save();
    
    res.json({
      success: true,
      message: `Task "${task.taskName}" ${task.completed ? 'marked as complete' : 'unmarked'}`,
      task
    });
    
  } catch (error) {
    console.error('Voice complete task error:', error);
    res.status(500).json({
      success: false,
      message: 'Error completing task'
    });
  }
});

// @route   POST /api/tasks/voice-update
// @desc    Update task by voice (with date context)
// @access  Private
router.post('/voice-update', protect, async (req, res) => {
  try {
    const { taskName, newTime, dateKeyword } = req.body;
    
    if (!taskName || !newTime) {
      return res.status(400).json({
        success: false,
        message: 'Task name and new time are required'
      });
    }
    
    const task = await findTaskByNameAndDate(req.user._id, taskName, dateKeyword);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task "${taskName}" not found for ${dateKeyword || 'today'}. Please check the task name and date.`
      });
    }
    
    task.time = newTime.trim();
    await task.save();
    
    res.json({
      success: true,
      message: `Task "${task.taskName}" updated to ${newTime}`,
      task
    });
    
  } catch (error) {
    console.error('Voice update task error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating task'
    });
  }
});

// @route   POST /api/tasks/voice-delete
// @desc    Delete task by voice (with date context)
// @access  Private
router.post('/voice-delete', protect, async (req, res) => {
  try {
    const { taskName, dateKeyword } = req.body;
    
    if (!taskName) {
      return res.status(400).json({
        success: false,
        message: 'Task name is required'
      });
    }
    
    const task = await findTaskByNameAndDate(req.user._id, taskName, dateKeyword);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task "${taskName}" not found for ${dateKeyword || 'today'}. Please check the task name and date.`
      });
    }
    
    await Task.findByIdAndDelete(task._id);
    
    res.json({
      success: true,
      message: `Task "${task.taskName}" deleted successfully`
    });
    
  } catch (error) {
    console.error('Voice delete task error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting task'
    });
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete task
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ 
      _id: req.params.id, 
      userId: req.user._id 
    });
    
    if (!task) {
      return res.status(404).json({ 
        success: false,
        message: 'Task not found' 
      });
    }
    
    res.json({
      success: true,
      message: 'Task deleted successfully'
    });

  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error deleting task' 
    });
  }
});

module.exports = router;