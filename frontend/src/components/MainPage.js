import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
import { FaMicrophone, FaEdit, FaTrash, FaSave, FaTimes } from 'react-icons/fa';

const MainPage = ({ user, onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [editData, setEditData] = useState({ taskName: '', time: '' });
  const [recognition, setRecognition] = useState(null);
  const [feedback, setFeedback] = useState('');
  
  // Use ref to always have latest tasks
  const tasksRef = useRef([]);
  
  useEffect(() => {
    tasksRef.current = tasks;
  }, [tasks]);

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
        console.log('🎤 SPEECH:', speechResult);
        setTranscript(speechResult);
        
        // Use setTimeout to ensure state is updated
        setTimeout(() => {
          processVoiceCommand(speechResult);
        }, 200);
      };

      recognitionInstance.onerror = (event) => {
        console.error('Speech error:', event.error);
        setIsListening(false);
        showFeedback('Voice error. Please try again.', 'error');
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    } else {
      showFeedback('Speech not supported. Use Chrome or Edge.', 'error');
    }
  };

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.data.success) {
        const fetchedTasks = response.data.tasks;
        setTasks(fetchedTasks);
        tasksRef.current = fetchedTasks;
        
        console.log('📋 TASKS LOADED:', fetchedTasks.length);
        fetchedTasks.forEach((t, i) => {
          console.log(`  ${i + 1}. "${t.taskName}" - ${t.category}`);
        });
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      showFeedback('Error loading tasks', 'error');
    }
  };

  const showFeedback = (message, type = 'success') => {
    setFeedback({ message, type });
    setTimeout(() => setFeedback(''), 4000);
  };

  const startListening = () => {
    if (recognition) {
      setIsListening(true);
      setTranscript('');
      setFeedback('');
      recognition.start();
    }
  };

  const findTask = (searchName) => {
    // Use ref to get latest tasks
    const currentTasks = tasksRef.current;
    const search = searchName.toLowerCase().trim();
    
    console.log('🔎 SEARCHING FOR:', `"${search}"`);
    console.log('📋 CURRENT TASKS:', currentTasks.length);
    
    if (currentTasks.length === 0) {
      console.log('  ❌ No tasks available');
      return null;
    }
    
    currentTasks.forEach((t, i) => {
      console.log(`  ${i + 1}. "${t.taskName}" (lowercase: "${t.taskName.toLowerCase()}")`);
    });
    
    // Strategy 1: Exact match
    let found = currentTasks.find(t => {
      const taskLower = t.taskName.toLowerCase().trim();
      const isMatch = taskLower === search;
      console.log(`  Comparing "${taskLower}" === "${search}": ${isMatch}`);
      return isMatch;
    });
    
    if (found) {
      console.log('  ✅ FOUND (exact match):', found.taskName);
      return found;
    }
    
    // Strategy 2: Task contains search
    found = currentTasks.find(t => {
      const taskLower = t.taskName.toLowerCase().trim();
      const isMatch = taskLower.includes(search);
      console.log(`  Comparing "${taskLower}".includes("${search}"): ${isMatch}`);
      return isMatch;
    });
    
    if (found) {
      console.log('  ✅ FOUND (contains):', found.taskName);
      return found;
    }
    
    // Strategy 3: Search contains task
    found = currentTasks.find(t => {
      const taskLower = t.taskName.toLowerCase().trim();
      const isMatch = search.includes(taskLower);
      console.log(`  Comparing "${search}".includes("${taskLower}"): ${isMatch}`);
      return isMatch;
    });
    
    if (found) {
      console.log('  ✅ FOUND (reverse contains):', found.taskName);
      return found;
    }
    
    console.log('  ❌ NOT FOUND for:', `"${search}"`);
    return null;
  };

  const processVoiceCommand = (command) => {
    const lower = command.toLowerCase().trim();
    console.log('\n=========================');
    console.log('🔍 PROCESSING COMMAND:', lower);
    console.log('=========================');
    
    // ADD TASK
    if (lower.includes('add task')) {
      console.log('➕ ADD TASK DETECTED');
      const match = lower.match(/add task (.+?) at (.+)/i);
      if (match) {
        let taskName = match[1].trim();
        let timeStr = match[2].trim();
        let dateKeyword = null;
        
        if (timeStr.includes('tomorrow')) {
          dateKeyword = 'tomorrow';
          timeStr = timeStr.replace(/tomorrow/gi, '').trim();
        } else if (timeStr.includes('today')) {
          dateKeyword = null;
          timeStr = timeStr.replace(/today/gi, '').trim();
        }
        
        console.log('  Task:', taskName, '| Time:', timeStr, '| When:', dateKeyword || 'today');
        addTask(taskName, timeStr, dateKeyword);
      }
      return;
    }
    
    // MARK/COMPLETE
    if (lower.includes('mark') || lower.includes('complete')) {
      console.log('✅ MARK/COMPLETE DETECTED');
      console.log('  Original command:', `"${lower}"`);
      
      // Remove all possible trigger words and phrases
      let taskName = lower;
      
      // Remove from start
      taskName = taskName.replace(/^mark\s+/i, '');
      taskName = taskName.replace(/^complete\s+/i, '');
      
      // Remove from end
      taskName = taskName.replace(/\s+as\s+complete$/i, '');
      taskName = taskName.replace(/\s+as\s+completed$/i, '');
      taskName = taskName.replace(/\s+complete$/i, '');
      taskName = taskName.replace(/\s+completed$/i, '');
      taskName = taskName.replace(/\s+done$/i, '');
      
      // Remove word "task" anywhere
      taskName = taskName.replace(/\s+task\s+/gi, ' ');
      taskName = taskName.replace(/^task\s+/gi, '');
      taskName = taskName.replace(/\s+task$/gi, '');
      
      // Final trim
      taskName = taskName.trim();
      
      console.log('  After cleanup:', `"${taskName}"`);
      completeTask(taskName);
      return;
    }
    
    // UPDATE
    if (lower.includes('update') && lower.includes('to')) {
      console.log('🔄 UPDATE DETECTED');
      const match = lower.match(/update (.+?) to (.+)/i);
      if (match) {
        let taskName = match[1].trim();
        let newTime = match[2].trim();
        
        // Remove word "task"
        taskName = taskName.replace(/\s+task\s*/gi, '').trim();
        
        console.log('  Task:', `"${taskName}"`, '| New time:', newTime);
        updateTaskTime(taskName, newTime);
      }
      return;
    }
    
    // DELETE
    if (lower.includes('delete') || lower.includes('remove')) {
      console.log('🗑️ DELETE DETECTED');
      console.log('  Original command:', `"${lower}"`);
      
      let taskName = lower;
      
      // Remove from start
      taskName = taskName.replace(/^delete\s+/i, '');
      taskName = taskName.replace(/^remove\s+/i, '');
      
      // Remove from end
      taskName = taskName.replace(/\s+task$/i, '');
      
      // Remove word "task" anywhere
      taskName = taskName.replace(/\s+task\s+/gi, ' ');
      taskName = taskName.replace(/^task\s+/gi, '');
      
      // Final trim
      taskName = taskName.trim();
      
      console.log('  After cleanup:', `"${taskName}"`);
      deleteTaskByVoice(taskName);
      return;
    }
    
    showFeedback('Command not recognized', 'error');
  };

  const addTask = async (taskName, time, dateKeyword) => {
    try {
      const token = localStorage.getItem('token');
      
      let taskDate = new Date();
      if (dateKeyword === 'tomorrow') {
        taskDate.setDate(taskDate.getDate() + 1);
      }
      taskDate.setHours(0, 0, 0, 0);
      
      const response = await axios.post('http://localhost:5000/api/tasks', 
        { 
          taskName, 
          time,
          date: taskDate.toISOString(),
          command: dateKeyword ? `add task ${taskName} at ${time} ${dateKeyword}` : null
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        await fetchTasks();
        showFeedback(`✓ Added "${taskName}" ${dateKeyword ? 'for ' + dateKeyword : 'for today'}`, 'success');
      }
    } catch (error) {
      console.error('Add error:', error);
      showFeedback('Error adding task', 'error');
    }
  };

  const completeTask = async (taskName) => {
    console.log('\n🎯 COMPLETE TASK FUNCTION');
    const task = findTask(taskName);
    
    if (task) {
      console.log('✅ Task found! Completing:', task.taskName);
      try {
        const token = localStorage.getItem('token');
        await axios.put(`http://localhost:5000/api/tasks/${task._id}`,
          { completed: !task.completed },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        
        await fetchTasks();
        showFeedback(`✓ Marked "${task.taskName}" as ${task.completed ? 'incomplete' : 'complete'}`, 'success');
      } catch (error) {
        console.error('Complete error:', error);
        showFeedback('Error marking task', 'error');
      }
    } else {
      console.log('❌ Task not found');
      const allTasks = tasksRef.current.map(t => `"${t.taskName}"`).join(', ');
      showFeedback(`Task "${taskName}" not found. Available: ${allTasks}`, 'error');
    }
  };

  const updateTaskTime = async (taskName, newTime) => {
    console.log('\n🎯 UPDATE TASK FUNCTION');
    const task = findTask(taskName);
    
    if (task) {
      console.log('✅ Task found! Updating:', task.taskName);
      try {
        const token = localStorage.getItem('token');
        await axios.put(`http://localhost:5000/api/tasks/${task._id}`,
          { time: newTime },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        
        await fetchTasks();
        showFeedback(`✓ Updated "${task.taskName}" to ${newTime}`, 'success');
      } catch (error) {
        console.error('Update error:', error);
        showFeedback('Error updating task', 'error');
      }
    } else {
      console.log('❌ Task not found');
      const allTasks = tasksRef.current.map(t => `"${t.taskName}"`).join(', ');
      showFeedback(`Task "${taskName}" not found. Available: ${allTasks}`, 'error');
    }
  };

  const deleteTaskByVoice = async (taskName) => {
    console.log('\n🎯 DELETE TASK FUNCTION');
    const task = findTask(taskName);
    
    if (task) {
      console.log('✅ Task found! Deleting:', task.taskName);
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/tasks/${task._id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        
        await fetchTasks();
        showFeedback(`✓ Deleted "${task.taskName}"`, 'success');
      } catch (error) {
        console.error('Delete error:', error);
        showFeedback('Error deleting task', 'error');
      }
    } else {
      console.log('❌ Task not found');
      const allTasks = tasksRef.current.map(t => `"${t.taskName}"`).join(', ');
      showFeedback(`Task "${taskName}" not found. Available: ${allTasks}`, 'error');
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
      showFeedback('Error updating task', 'error');
    }
  };

  const handleManualDelete = async (taskId) => {
    if (window.confirm('Delete this task?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/tasks/${taskId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchTasks();
        showFeedback('Task deleted', 'success');
      } catch (error) {
        showFeedback('Error deleting task', 'error');
      }
    }
  };

  const handleStartEdit = (task) => {
    setEditingTask(task._id);
    setEditData({ taskName: task.taskName, time: task.time });
  };

  const handleSaveEdit = async (taskId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/tasks/${taskId}`,
        editData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
      setEditingTask(null);
      showFeedback('Task updated', 'success');
    } catch (error) {
      showFeedback('Error updating task', 'error');
    }
  };

  const categorizedTasks = {
    today: tasks.filter(t => t.category === 'today'),
    tomorrow: tasks.filter(t => t.category === 'tomorrow')
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">
      <Navbar onLogout={onLogout} />

      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8 border border-sky-100">
          <h1 className="text-4xl font-bold text-sky-700 mb-2">🎙️ Voice Assistant</h1>
          <p className="text-sky-600">Welcome back, {user?.name || user?.username}!</p>
          
          {/* Feedback */}
          {feedback && (
            <div className={`mt-4 p-4 rounded-xl font-medium ${
              feedback.type === 'success' 
                ? 'bg-green-50 text-green-700 border-2 border-green-200' 
                : 'bg-rose-50 text-rose-700 border-2 border-rose-200'
            }`}>
              {feedback.message}
            </div>
          )}
          
          {/* Voice Button */}
          <div className="mt-8 text-center">
            <button
              onClick={startListening}
              disabled={isListening}
              className={`${
                isListening 
                  ? 'bg-gradient-to-r from-sky-400 to-cyan-400 animate-pulse scale-110' 
                  : 'bg-gradient-to-r from-sky-300 to-cyan-300 hover:from-sky-400 hover:to-cyan-400'
              } text-white p-10 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 disabled:opacity-70`}
            >
              <FaMicrophone className="text-6xl" />
            </button>
            <p className="mt-5 text-xl font-bold text-sky-700">
              {isListening ? '🎤 Listening...' : 'Click to Speak'}
            </p>
            {transcript && (
              <div className="mt-4 text-sky-700 text-lg italic bg-sky-50 p-4 rounded-xl inline-block border-2 border-sky-200">
                <strong>You said:</strong> "{transcript}"
              </div>
            )}
          </div>

          {/* Commands Guide */}
          <div className="mt-8 bg-gradient-to-r from-sky-50 to-cyan-50 p-6 rounded-2xl border-2 border-sky-200">
            <h3 className="font-bold text-sky-900 mb-5 text-xl flex items-center">
              📢 Voice Commands Guide
            </h3>
            
            <div className="space-y-4">
              {/* Add Tasks */}
              <div className="bg-white p-4 rounded-xl border-2 border-green-200 shadow-sm">
                <h4 className="font-bold text-green-700 mb-3 text-lg">➕ ADD TASKS</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg font-mono mr-3 min-w-[100px] text-center">TODAY</span>
                    <span className="text-gray-700">"<strong>Add task yoga at 6 AM</strong>"</span>
                  </div>
                  <div className="flex items-start">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg font-mono mr-3 min-w-[100px] text-center">TOMORROW</span>
                    <span className="text-gray-700">"<strong>Add task gym at 7 PM tomorrow</strong>"</span>
                  </div>
                </div>
              </div>

              {/* Mark Complete */}
              <div className="bg-white p-4 rounded-xl border-2 border-blue-200 shadow-sm">
                <h4 className="font-bold text-blue-700 mb-3 text-lg">✅ MARK AS COMPLETE</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg font-mono mr-3">Option 1</span>
                    <span className="text-gray-700">"<strong>Mark yoga as complete</strong>"</span>
                  </div>
                  <div className="flex items-start">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg font-mono mr-3">Option 2</span>
                    <span className="text-gray-700">"<strong>Complete yoga</strong>"</span>
                  </div>
                </div>
              </div>

              {/* Update Time */}
              <div className="bg-white p-4 rounded-xl border-2 border-purple-200 shadow-sm">
                <h4 className="font-bold text-purple-700 mb-3 text-lg">🔄 UPDATE TIME</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start">
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg font-mono mr-3">Example</span>
                    <span className="text-gray-700">"<strong>Update yoga to 8 AM</strong>"</span>
                  </div>
                </div>
              </div>

              {/* Delete */}
              <div className="bg-white p-4 rounded-xl border-2 border-rose-200 shadow-sm">
                <h4 className="font-bold text-rose-700 mb-3 text-lg">🗑️ DELETE TASKS</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start">
                    <span className="bg-rose-100 text-rose-700 px-3 py-1 rounded-lg font-mono mr-3">Example</span>
                    <span className="text-gray-700">"<strong>Delete yoga</strong>"</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 p-4 bg-yellow-50 rounded-xl border-2 border-yellow-300">
              <p className="text-sm text-yellow-800 font-bold mb-2">
                💡 IMPORTANT TIPS:
              </p>
              <ul className="text-sm text-yellow-700 space-y-1 ml-4">
                <li>• <strong>Use EXACT task name</strong> (if task is "yoga", say "yoga" not "yoga task")</li>
                <li>• Open browser console (F12) to see detailed debug logs</li>
                <li>• First ADD a task, then try to MARK/UPDATE/DELETE it</li>
                <li>• Check console to see what task name was extracted</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Tasks Display */}
        <div className="grid md:grid-cols-2 gap-6">
          <TaskCategory 
            title="📅 Today" 
            tasks={categorizedTasks.today}
            color="sky"
            onComplete={handleManualComplete}
            onDelete={handleManualDelete}
            onEdit={handleStartEdit}
            onSave={handleSaveEdit}
            editingTask={editingTask}
            editData={editData}
            setEditData={setEditData}
            setEditingTask={setEditingTask}
          />

          <TaskCategory 
            title="📆 Tomorrow" 
            tasks={categorizedTasks.tomorrow}
            color="cyan"
            onComplete={handleManualComplete}
            onDelete={handleManualDelete}
            onEdit={handleStartEdit}
            onSave={handleSaveEdit}
            editingTask={editingTask}
            editData={editData}
            setEditData={setEditData}
            setEditingTask={setEditingTask}
          />
        </div>
      </div>
    </div>
  );
};

const TaskCategory = ({ title, tasks, color, onComplete, onDelete, onEdit, onSave, editingTask, editData, setEditData, setEditingTask }) => {
  const colorClasses = {
    sky: { 
      bg: 'bg-sky-50', 
      border: 'border-sky-300', 
      text: 'text-sky-800',
      header: 'bg-gradient-to-r from-sky-100 to-sky-200'
    },
    cyan: { 
      bg: 'bg-cyan-50', 
      border: 'border-cyan-300', 
      text: 'text-cyan-800',
      header: 'bg-gradient-to-r from-cyan-100 to-cyan-200'
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 border-2 border-sky-100">
      <div className={`${colorClasses[color].header} p-4 rounded-2xl mb-5 border-2 ${colorClasses[color].border}`}>
        <h2 className={`text-2xl font-bold ${colorClasses[color].text}`}>
          {title} <span className="text-lg">({tasks.length})</span>
        </h2>
      </div>
      
      {tasks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-sky-300 text-lg">No tasks yet</p>
          <p className="text-sky-400 text-sm mt-2">Add tasks using voice commands</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map(task => (
            <div
              key={task._id}
              className={`${colorClasses[color].bg} border-2 ${colorClasses[color].border} rounded-2xl p-4 transition-all hover:shadow-lg hover:scale-[1.02]`}
            >
              {editingTask === task._id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editData.taskName}
                    onChange={(e) => setEditData({ ...editData, taskName: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-sky-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                  <input
                    type="text"
                    value={editData.time}
                    onChange={(e) => setEditData({ ...editData, time: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-sky-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400"
                    placeholder="e.g., 3 PM"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => onSave(task._id)}
                      className="flex-1 flex items-center justify-center bg-green-100 text-green-700 px-4 py-2 rounded-xl hover:bg-green-200 border-2 border-green-300 font-medium"
                    >
                      <FaSave className="mr-2" /> Save
                    </button>
                    <button
                      onClick={() => setEditingTask(null)}
                      className="flex-1 flex items-center justify-center bg-sky-100 text-sky-700 px-4 py-2 rounded-xl hover:bg-sky-200 border-2 border-sky-300 font-medium"
                    >
                      <FaTimes className="mr-2" /> Cancel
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
                      className="mr-4 w-6 h-6 cursor-pointer accent-sky-500"
                    />
                    <div>
                      <p className={`font-bold text-lg text-sky-900 ${task.completed ? 'line-through text-sky-400' : ''}`}>
                        {task.taskName}
                      </p>
                      <p className="text-sm text-sky-600 font-medium">🕐 {task.time}</p>
                      {task.completed && (
                        <span className="text-xs text-green-700 font-bold bg-green-100 px-3 py-1 rounded-full mt-2 inline-block border border-green-300">
                          ✓ Completed
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit(task)}
                      className="text-sky-600 hover:text-sky-800 p-3 hover:bg-sky-100 rounded-xl transition-all border-2 border-transparent hover:border-sky-300"
                      title="Edit"
                    >
                      <FaEdit className="text-xl" />
                    </button>
                    <button
                      onClick={() => onDelete(task._id)}
                      className="text-rose-600 hover:text-rose-800 p-3 hover:bg-rose-100 rounded-xl transition-all border-2 border-transparent hover:border-rose-300"
                      title="Delete"
                    >
                      <FaTrash className="text-xl" />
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