import React from 'react';
import { Link } from 'react-router-dom';
import { FaMicrophone, FaTasks, FaRobot, FaClock } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      {/* Navbar */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <FaRobot className="text-3xl text-indigo-600 mr-2" />
              <span className="text-2xl font-bold text-gray-800">VoiceAssist</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium">About</Link>
              <Link to="/signin" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                Sign In
              </Link>
              <Link to="/signup" className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
            Your Smart Voice Assistant
          </h1>
          <p className="text-xl md:text-2xl text-white mb-12 max-w-3xl mx-auto">
            Manage your tasks effortlessly with voice commands. Add, update, and complete tasks just by speaking!
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/signup" className="bg-white text-indigo-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition shadow-2xl">
              Get Started Free
            </Link>
            <Link to="/about" className="bg-indigo-800 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-900 transition shadow-2xl">
              Learn More
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition">
            <div className="flex justify-center mb-4">
              <FaMicrophone className="text-6xl text-indigo-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Voice Control</h3>
            <p className="text-gray-600 text-center">
              Simply speak to add, update, or complete tasks. No typing required!
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition">
            <div className="flex justify-center mb-4">
              <FaTasks className="text-6xl text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Task Management</h3>
            <p className="text-gray-600 text-center">
              Organize tasks by today, tomorrow, or custom dates. Never miss a deadline!
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition">
            <div className="flex justify-center mb-4">
              <FaClock className="text-6xl text-pink-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Time Tracking</h3>
            <p className="text-gray-600 text-center">
              Set specific times for tasks and get them organized chronologically.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-indigo-600">1</span>
              </div>
              <h4 className="font-semibold text-lg mb-2">Sign Up</h4>
              <p className="text-gray-600">Create your free account</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">2</span>
              </div>
              <h4 className="font-semibold text-lg mb-2">Setup Profile</h4>
              <p className="text-gray-600">Complete your personal details</p>
            </div>
            <div className="text-center">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-pink-600">3</span>
              </div>
              <h4 className="font-semibold text-lg mb-2">Start Speaking</h4>
              <p className="text-gray-600">Use voice commands to add tasks</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">4</span>
              </div>
              <h4 className="font-semibold text-lg mb-2">Stay Organized</h4>
              <p className="text-gray-600">Manage all your tasks effortlessly</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-white mb-8">Join thousands of users managing tasks with voice commands!</p>
          <Link to="/signup" className="bg-white text-indigo-600 px-12 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition shadow-2xl inline-block">
            Create Free Account
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">&copy; 2025 VoiceAssist. All rights reserved.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <Link to="/about" className="hover:text-indigo-400">About</Link>
            <a href="#" className="hover:text-indigo-400">Privacy</a>
            <a href="#" className="hover:text-indigo-400">Terms</a>
            <a href="#" className="hover:text-indigo-400">Contact</a>
          </div>
        </div>
      </footer>

      {/* Bottom Sign Up Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <Link to="/signup" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-full shadow-2xl hover:shadow-3xl transition transform hover:scale-110 flex items-center">
          <span className="mr-2">Sign Up Now</span>
          <span className="text-2xl">→</span>
        </Link>
      </div>
    </div>
  );
};

export default Home;