import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaEnvelope, FaLock, FaRobot, FaEye, FaEyeSlash } from 'react-icons/fa';
import { FaMicrophone } from 'react-icons/fa';


const Signin = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Clear error on input change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/signin', formData);

      if (response.data.success) {
        // Call onLogin with user data including token
        onLogin({
          ...response.data.user,
          token: response.data.token
        });
        
        // Navigate based on profile completion
        if (response.data.user.isProfileComplete) {
          navigate('/main');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-rose-50 flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 w-full max-w-md p-8">

      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="bg-sky-100 p-3 rounded-full">
            <FaMicrophone className="text-sky-500 text-2xl" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-700">
          Welcome Back
        </h2>
        <p className="text-slate-600 mt-2">
          Sign in to continue to VoiceAssist
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Email */}
        <div>
          <label className="block text-slate-700 font-medium mb-2">
            Email
          </label>
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-3.5 text-slate-400" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-200"
              placeholder="Enter your email"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-slate-700 font-medium mb-2">
            Password
          </label>
          <div className="relative">
            <FaLock className="absolute left-3 top-3.5 text-slate-400" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full pl-10 pr-12 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-200"
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        {/* Remember & Forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center text-sm text-slate-600">
            <input type="checkbox" className="mr-2 accent-sky-400" />
            Remember me
          </label>
          <Link
            to="/forgot-password"
            className="text-sm text-sky-500 hover:text-sky-600"
          >
            Forgot Password?
          </Link>
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-sky-100 text-sky-700 py-3 rounded-xl font-semibold hover:bg-sky-200 transition disabled:opacity-50"
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>

      {/* Footer links */}
      <div className="mt-6 text-center">
        <p className="text-slate-600">
          Don’t have an account?{' '}
          <Link to="/signup" className="text-sky-500 font-medium hover:text-sky-600">
            Sign Up
          </Link>
        </p>
      </div>

      <div className="mt-4 text-center">
        <Link to="/" className="text-slate-500 hover:text-slate-700 text-sm">
          ← Back to Home
        </Link>
      </div>

    </div>
  </div>
);

};

export default Signin;