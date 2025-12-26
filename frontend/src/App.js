import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import MainPage from './components/MainPage';
import About from './components/About';
import ForgotPassword from './components/ForgotPassword';
import Contact from './components/Contact';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = () => {
    try {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      
      if (token && userData) {
        const parsedUser = JSON.parse(userData);
        setIsAuthenticated(true);
        setUser(parsedUser);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    localStorage.setItem('token', userData.token);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const updateUserProfile = (updatedUser) => {
    setUser(updatedUser);
    const storedUser = JSON.parse(localStorage.getItem('user'));
    const mergedUser = { ...storedUser, ...updatedUser };
    localStorage.setItem('user', JSON.stringify(mergedUser));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-500">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        
        {/* Auth Routes - Redirect if already logged in */}
        <Route 
          path="/signin" 
          element={
            isAuthenticated 
              ? <Navigate to={user?.isProfileComplete ? "/main" : "/dashboard"} replace /> 
              : <Signin onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/signup" 
          element={
            isAuthenticated 
              ? <Navigate to="/dashboard" replace /> 
              : <Signup />
          } 
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Protected Routes - Require authentication */}
        <Route 
          path="/dashboard" 
          element={
            isAuthenticated 
              ? <Dashboard user={user} onLogout={handleLogout} onUpdateProfile={updateUserProfile} /> 
              : <Navigate to="/signin" replace />
          } 
        />
        <Route 
          path="/main" 
          element={
            isAuthenticated 
              ? (user?.isProfileComplete 
                  ? <MainPage user={user} onLogout={handleLogout} /> 
                  : <Navigate to="/dashboard" replace />
                )
              : <Navigate to="/signin" replace />
          } 
        />
        
        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;