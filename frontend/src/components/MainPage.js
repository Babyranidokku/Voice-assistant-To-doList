// ========== frontend/src/components/MainPage.js ==========
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaMicrophone, FaHome, FaInfoCircle, FaTachometerAlt, FaSignOutAlt, FaCheck, FaEdit, FaTrash, FaBars, FaTimes } from 'react-icons/fa';

const MainPage = ({ user, onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    fetchTasks();
    initializeSpeechRecognition();
  }, []);

  const initializeSpeechRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onresult = (event) => {
        const speechResult = event.results[0][0].transcript;
        setTranscript(speechResult);
        processVoiceCommand(speechResult);
      };

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        alert('Voice recognition error. Please try again.');
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    } else {
      alert('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
    }
  };

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const startListening = () => {
    if (recognition) {
      setIsListening(true);
      setTranscript('');
      recognition.start();
    }
  };

  const processVoiceCommand = async (command) => {
    const lowerCommand = command.toLowerCase();
    
    // Add task: "add task buy groceries at 3 pm"
    if (lowerCommand.includes('add task')) {
      const match = lowerCommand.match(/add task (.+?) at (.+)/);
      if (match) {
        const taskName = match[1].trim();
        const time = match[2].trim();
        await addTask(taskName, time);
      } else {
        alert('Please use format: "Add task [task name] at [time]"');
      }
    }
    // Complete task: "mark buy groceries as complete" or "complete buy groceries"
    else if (lowerCommand.includes('mark') && lowerCommand.includes('complete') || 
             lowerCommand.includes('complete')) {
      const taskName = lowerCommand
        .replace(/mark|as complete|complete/gi, '')
        .trim();
      await completeTask(taskName);
    }
    // Update task: "update buy groceries to 5 pm"
    else if (lowerCommand.includes('update') && lowerCommand.includes('to')) {
      const match = lowerCommand.match(/update (.+?) to (.+)/);
      if (match) {
        const taskName = match[1].trim();
        const newTime = match[2].trim();
        await updateTask(taskName, newTime);
      }
    }
    // Delete task: "delete buy groceries" or "remove buy groceries"
    else if (lowerCommand.includes('delete') || lowerCommand.includes('remove')) {
      const taskName = lowerCommand
        .replace(/delete|remove/gi, '')
        .trim();
      await deleteTask(taskName);
    }
    else {
      alert('Command not recognized. Try:\n- Add task [name] at [time]\n- Mark [task] as complete\n- Update [task] to [new time]\n- Delete [task]');
    }
  };

  const addTask = async (taskName, time) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/tasks', 
        { taskName, time },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
      alert(`Task "${taskName}" added successfully!`);
    } catch (error) {
      alert('Error adding task');
    }
  };

  const completeTask = async (taskName) => {
    const task = tasks.find(t => t.taskName.toLowerCase().includes(taskName));
    if (task) {
      try {
        const token = localStorage.getItem('token');
        await axios.put(`http://localhost:5000/api/tasks/${task._id}`,
          { completed: true },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchTasks();
        alert(`Task "${task.taskName}" marked as complete!`);
      } catch (error) {
        alert('Error completing task');
      }
    } else {
      alert(`Task "${taskName}" not found`);
    }
  };

  const updateTask = async (taskName, newTime) => {
    const task = tasks.find(t => t.taskName.toLowerCase().includes(taskName));
    if (task) {
      try {
        const token = localStorage.getItem('token');
        await axios.put(`http://localhost:5000/api/tasks/${task._id}`,
          { time: newTime },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchTasks();
        alert(`Task "${task.taskName}" updated to ${newTime}!`);
      } catch (error) {
        alert('Error updating task');
      }
    } else {
      alert(`Task "${taskName}" not found`);
    }
  };

  const deleteTask = async (taskName) => {
    const task = tasks.find(t => t.taskName.toLowerCase().includes(taskName));
    if (task) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/tasks/${task._id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchTasks();
        alert(`Task "${task.taskName}" deleted!`);
      } catch (error) {
        alert('Error deleting task');
      }
    } else {
      alert(`Task "${taskName}" not found`);
    }
  };

  const handleManualComplete = async (taskId, currentStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/tasks/${taskId}`,
        { completed: !currentStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
    } catch (error) {
      alert('Error updating task');
    }
  };

  const handleManualDelete = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/tasks/${taskId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchTasks();
      } catch (error) {
        alert('Error deleting task');
      }
    }
  };

  const handleManualUpdate = async (taskId, newData) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/tasks/${taskId}`,
        newData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
      setEditingTask(null);
    } catch (error) {
      alert('Error updating task');
    }
  };

  const categorizedTasks = {
    today: tasks.filter(t => t.category === 'today'),
    tomorrow: tasks.filter(t => t.category === 'tomorrow'),
    yesterday: tasks.filter(t => t.category === 'yesterday'),
    previous: tasks.filter(t => t.category === 'previous')
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 right-4 z-50 lg:hidden bg-indigo-600 text-white p-3 rounded-full shadow-lg"
      >
        {sidebarOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Sidebar */}
      <div className={`fixed right-0 top-0 h-full bg-white shadow-2xl w-64 transform transition-transform duration-300 z-40 ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'} lg:translate-x-0`}>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-indigo-600 mb-8">Navigation</h2>
          <nav className="space-y-4">
            <Link to="/" className="flex items-center text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 p-3 rounded-lg transition">
              <FaHome className="mr-3" /> Home
            </Link>
            <Link to="/about" className="flex items-center text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 p-3 rounded-lg transition">
              <FaInfoCircle className="mr-3" /> About
            </Link>
            <Link to="/dashboard" className="flex items-center text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 p-3 rounded-lg transition">
              <FaTachometerAlt className="mr-3" /> Dashboard
            </Link>
            <button
              onClick={onLogout}
              className="flex items-center w-full text-red-600 hover:text-red-800 hover:bg-red-50 p-3 rounded-lg transition"
            >
              <FaSignOutAlt className="mr-3" /> Logout
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:mr-64 p-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Voice Assistant</h1>
            <p className="text-gray-600">Welcome back, {user?.name || user?.username}!</p>
            
            {/* Voice Control Section */}
            <div className="mt-8 text-center">
              <button
                onClick={startListening}
                disabled={isListening}
                className={`mic-button ${isListening ? 'recording' : ''} bg-gradient-to-r from-red-500 to-pink-500 text-white p-8 rounded-full shadow-2xl hover:shadow-3xl transition transform hover:scale-105 disabled:opacity-50`}
              >
                <FaMicrophone className="text-5xl" />
              </button>
              <p className="mt-4 text-lg font-semibold text-gray-700">
                {isListening ? 'Listening...' : 'Click to speak'}
              </p>
              {transcript && (
                <p className="mt-2 text-indigo-600 italic">"{transcript}"</p>
              )}
            </div>

            {/* Voice Commands Guide */}
            <div className="mt-8 bg-indigo-50 p-6 rounded-lg">
              <h3 className="font-bold text-gray-800 mb-3">Voice Commands:</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• "Add task [task name] at [time]" - Create new task</li>
                <li>• "Mark [task name] as complete" - Complete a task</li>
                <li>• "Update [task name] to [new time]" - Change task time</li>
                <li>• "Delete [task name]" - Remove a task</li>
              </ul>
            </div>
          </div>

          {/* Tasks Display */}
          <div className="space-y-6">
            {/* Today's Tasks */}
            <TaskCategory 
              title="Today" 
              tasks={categorizedTasks.today}
              color="indigo"
              onComplete={handleManualComplete}
              onDelete={handleManualDelete}
              onUpdate={handleManualUpdate}
              editingTask={editingTask}
              setEditingTask={setEditingTask}
            />

            {/* Tomorrow's Tasks */}
            <TaskCategory 
              title="Tomorrow" 
              tasks={categorizedTasks.tomorrow}
              color="purple"
              onComplete={handleManualComplete}
              onDelete={handleManualDelete}
              onUpdate={handleManualUpdate}
              editingTask={editingTask}
              setEditingTask={setEditingTask}
            />

            {/* Yesterday's Tasks */}
            <TaskCategory 
              title="Yesterday" 
              tasks={categorizedTasks.yesterday}
              color="orange"
              onComplete={handleManualComplete}
              onDelete={handleManualDelete}
              onUpdate={handleManualUpdate}
              editingTask={editingTask}
              setEditingTask={setEditingTask}
            />

            {/* Previous Tasks */}
            <TaskCategory 
              title="Previous" 
              tasks={categorizedTasks.previous}
              color="gray"
              onComplete={handleManualComplete}
              onDelete={handleManualDelete}
              onUpdate={handleManualUpdate}
              editingTask={editingTask}
              setEditingTask={setEditingTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const TaskCategory = ({ title, tasks, color, onComplete, onDelete, onUpdate, editingTask, setEditingTask }) => {
  const [editData, setEditData] = useState({ taskName: '', time: '' });

  const colorClasses = {
    indigo: 'bg-indigo-50 border-indigo-200',
    purple: 'bg-purple-50 border-purple-200',
    orange: 'bg-orange-50 border-orange-200',
    gray: 'bg-gray-50 border-gray-200'
  };

  const handleEdit = (task) => {
    setEditingTask(task._id);
    setEditData({ taskName: task.taskName, time: task.time });
  };

  const handleSave = (taskId) => {
    onUpdate(taskId, editData);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className={`text-2xl font-bold mb-4 text-${color}-600`}>
        {title} ({tasks.length})
      </h2>
      {tasks.length === 0 ? (
        <p className="text-gray-500 italic">No tasks</p>
      ) : (
        <div className="space-y-3">
          {tasks.map(task => (
            <div
              key={task._id}
              className={`${colorClasses[color]} border-2 rounded-lg p-4 transition hover:shadow-md`}
            >
              {editingTask === task._id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editData.taskName}
                    onChange={(e) => setEditData({ ...editData, taskName: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                  <input
                    type="text"
                    value={editData.time}
                    onChange={(e) => setEditData({ ...editData, time: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleSave(task._id)}
                      className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingTask(null)}
                      className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center flex-1">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => onComplete(task._id, task.completed)}
                      className="mr-4 w-5 h-5 cursor-pointer"
                    />
                    <div>
                      <p className={`font-semibold text-gray-800 ${task.completed ? 'line-through text-gray-500' : ''}`}>
                        {task.taskName}
                      </p>
                      <p className="text-sm text-gray-600">{task.time}</p>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleEdit(task)}
                      className="text-blue-600 hover:text-blue-800 p-2"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => onDelete(task._id)}
                      className="text-red-600 hover:text-red-800 p-2"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MainPage;