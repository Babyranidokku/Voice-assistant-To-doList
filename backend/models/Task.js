const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  taskName: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  completed: {
    type: Boolean,
    default: false
  },
  category: {
    type: String,
    enum: ['today', 'tomorrow', 'yesterday', 'previous'],
    default: 'today'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);