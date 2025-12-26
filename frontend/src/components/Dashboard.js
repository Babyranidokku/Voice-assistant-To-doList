// ==================== DASHBOARD.JS ====================
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';
import {
  FaTasks,
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
  FaCamera,
  FaCheckCircle,
  FaTimesCircle,
  FaUser,
  FaCalendarDay,
  FaCalendarAlt
} from 'react-icons/fa';

const Dashboard = ({ user, onLogout, onUpdateProfile }) => {
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    gender: '',
    employment: '',
    profileImage: 'https://via.placeholder.com/150'
  });
  const [tasks, setTasks] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
    fetchTasks();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) {
        setProfile(res.data.user);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) setTasks(res.data.tasks);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(
        'http://localhost:5000/api/auth/profile',
        profile,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setProfile(res.data.user);
        setIsEditing(false);
        if (onUpdateProfile) onUpdateProfile(res.data.user);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const categorizedTasks = {
    today: {
      completed: tasks.filter(t => t.category === 'today' && t.completed),
      notCompleted: tasks.filter(t => t.category === 'today' && !t.completed)
    },
    tomorrow: {
      completed: tasks.filter(t => t.category === 'tomorrow' && t.completed),
      notCompleted: tasks.filter(t => t.category === 'tomorrow' && !t.completed)
    }
  };

  const handleDeleteTask = async id => {
    if (window.confirm('Delete this task?')) {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTasks();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">
      <Navbar onLogout={onLogout} showLogout />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-sky-700 mb-8 flex items-center gap-3">
          <FaUser className="text-sky-500" />
          Dashboard
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* PROFILE SECTION */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-lg p-6 border-2 border-sky-100">
              <h2 className="text-2xl font-bold text-sky-700 mb-6 flex items-center">
                <FaUser className="mr-2" />
                Profile
              </h2>

              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <img
                    src={profile.profileImage}
                    alt="profile"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-32 h-32 rounded-full border-4 border-sky-200 object-cover cursor-pointer hover:border-sky-400 transition"
                  />
                  <div className="absolute bottom-2 right-2 bg-sky-300 p-2 rounded-full cursor-pointer hover:bg-sky-400 transition">
                    <FaCamera className="text-white" />
                  </div>
                </div>
                <input ref={fileInputRef} type="file" className="hidden" accept="image/*" />
                <h3 className="mt-4 text-2xl font-bold text-sky-800">
                  {profile.name || 'Your Name'}
                </h3>
                <p className="text-sky-600 text-sm mt-1">{user?.email}</p>
              </div>

              {!isEditing ? (
                <>
                  <div className="space-y-3 mb-6">
                    {[
                      { key: 'name', label: 'Name', icon: '👤' },
                      { key: 'age', label: 'Age', icon: '🎂' },
                      { key: 'gender', label: 'Gender', icon: '⚧' },
                      { key: 'employment', label: 'Employment', icon: '💼' }
                    ].map(({ key, label, icon }) => (
                      <div key={key} className="bg-sky-50 p-4 rounded-xl border-2 border-sky-200">
                        <p className="text-xs text-sky-600 font-bold uppercase mb-1">
                          {icon} {label}
                        </p>
                        <p className="text-sky-900 font-semibold text-lg">
                          {profile[key] || 'Not set'}
                        </p>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="w-full bg-gradient-to-r from-sky-300 to-cyan-300 hover:from-sky-400 hover:to-cyan-400 text-white py-3 rounded-xl font-bold transition shadow-lg hover:shadow-xl"
                  >
                    <FaEdit className="inline mr-2" /> Edit Profile
                  </button>
                </>
              ) : (
                <form onSubmit={handleSaveProfile} className="space-y-3">
                  <input
                    name="name"
                    value={profile.name}
                    onChange={e => setProfile({ ...profile, name: e.target.value })}
                    placeholder="Name"
                    className="w-full border-2 border-sky-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
                    required
                  />
                  <input
                    name="age"
                    value={profile.age}
                    onChange={e => setProfile({ ...profile, age: e.target.value })}
                    placeholder="Age"
                    type="number"
                    className="w-full border-2 border-sky-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                  <select
                    name="gender"
                    value={profile.gender}
                    onChange={e => setProfile({ ...profile, gender: e.target.value })}
                    className="w-full border-2 border-sky-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  >
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                  <select
                    name="employment"
                    value={profile.employment}
                    onChange={e => setProfile({ ...profile, employment: e.target.value })}
                    className="w-full border-2 border-sky-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  >
                    <option value="">Select Employment</option>
                    <option>Student</option>
                    <option>Employee</option>
                    <option>Self-Employed</option>
                    <option>Unemployed</option>
                  </select>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-green-100 hover:bg-green-200 border-2 border-green-300 text-green-700 py-3 rounded-xl font-bold transition"
                    >
                      <FaSave className="inline mr-2" /> {loading ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="flex-1 bg-sky-100 hover:bg-sky-200 border-2 border-sky-300 text-sky-700 py-3 rounded-xl font-bold transition"
                    >
                      <FaTimes className="inline mr-2" /> Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* TASKS SECTION */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-lg p-6 border-2 border-sky-100">
              <h2 className="text-2xl font-bold text-sky-700 mb-6 flex items-center">
                <FaTasks className="mr-3 text-sky-500" />
                Your Tasks
              </h2>

              {/* TODAY */}
              <TaskGroup
                title="📅 Today"
                icon={<FaCalendarDay className="text-sky-600" />}
                completed={categorizedTasks.today.completed}
                pending={categorizedTasks.today.notCompleted}
                onDelete={handleDeleteTask}
                color="sky"
              />

              {/* TOMORROW */}
              <TaskGroup
                title="📆 Tomorrow"
                icon={<FaCalendarAlt className="text-cyan-600" />}
                completed={categorizedTasks.tomorrow.completed}
                pending={categorizedTasks.tomorrow.notCompleted}
                onDelete={handleDeleteTask}
                color="cyan"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* COMPONENTS */
const TaskGroup = ({ title, icon, completed, pending, onDelete, color }) => {
  const colorClasses = {
    sky: {
      bg: 'bg-sky-50',
      border: 'border-sky-300',
      header: 'bg-gradient-to-r from-sky-100 to-sky-200'
    },
    cyan: {
      bg: 'bg-cyan-50',
      border: 'border-cyan-300',
      header: 'bg-gradient-to-r from-cyan-100 to-cyan-200'
    }
  };

  return (
    <div className="mb-8">
      <div className={`${colorClasses[color].header} p-4 rounded-2xl mb-4 border-2 ${colorClasses[color].border}`}>
        <h3 className="text-xl font-bold text-sky-800 flex items-center gap-2">
          {icon} {title}
        </h3>
      </div>

      {/* Completed Tasks */}
      <TaskList
        label="✅ Completed"
        tasks={completed}
        onDelete={onDelete}
        color={color}
        isCompleted={true}
      />

      {/* Pending Tasks */}
      <TaskList
        label="⏳ Not Completed"
        tasks={pending}
        onDelete={onDelete}
        color={color}
        isCompleted={false}
      />
    </div>
  );
};

const TaskList = ({ label, tasks, onDelete, color, isCompleted }) => {
  const colorClasses = {
    sky: {
      bg: 'bg-sky-50',
      border: 'border-sky-200'
    },
    cyan: {
      bg: 'bg-cyan-50',
      border: 'border-cyan-200'
    }
  };

  return (
    <div className="mb-6">
      <h4 className="flex items-center gap-2 text-sky-700 font-bold mb-3 text-lg">
        {label} ({tasks.length})
      </h4>
      {tasks.length === 0 ? (
        <p className="text-sky-400 italic text-center py-4 bg-sky-50 rounded-xl">
          No tasks
        </p>
      ) : (
        <div className="space-y-2">
          {tasks.map(task => (
            <div
              key={task._id}
              className={`${colorClasses[color].bg} border-2 ${colorClasses[color].border} p-4 rounded-xl flex justify-between items-center hover:shadow-md transition-all`}
            >
              <div className="flex items-center gap-3 flex-1">
                {isCompleted ? (
                  <FaCheckCircle className="text-green-500 text-xl" />
                ) : (
                  <FaTimesCircle className="text-orange-500 text-xl" />
                )}
                <div>
                  <p
                    className={`font-bold text-lg ${
                      task.completed
                        ? 'line-through text-sky-400'
                        : 'text-sky-900'
                    }`}
                  >
                    {task.taskName}
                  </p>
                  <p className="text-sm text-sky-600 font-medium">🕐 {task.time}</p>
                </div>
              </div>
              <button
                onClick={() => onDelete(task._id)}
                className="text-rose-500 hover:text-rose-700 p-3 hover:bg-rose-100 rounded-xl transition-all"
                title="Delete"
              >
                <FaTrash className="text-lg" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;