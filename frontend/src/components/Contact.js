import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaEnvelope, FaUser, FaComment, FaPaperPlane, FaCheckCircle, FaExclamationCircle, FaMicrophone, FaPhone, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import Navbar from './Navbar';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem('token');
  
  const handleLogout = () => {};

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccessMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMessage('');

    // Frontend validation
    if (formData.message.trim().length < 10) {
      setError('Message must be at least 10 characters long');
      setLoading(false);
      return;
    }

    try {
      console.log('Sending contact form data...');
      
      const response = await axios.post('http://localhost:5000/api/contact', formData, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 10000
      });
      
      console.log('Response:', response.data);
      
      if (response.data.success) {
        setSuccessMessage(response.data.message);
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        
        setTimeout(() => {
          navigate('/');
        }, 4000);
      }
    } catch (err) {
      console.error('Contact form error:', err);
      
      if (err.code === 'ECONNABORTED') {
        setError('Request timeout. Please check your internet connection and try again.');
      } else if (err.response) {
        setError(err.response.data.message || 'Failed to send message. Please try again.');
      } else if (err.request) {
        setError('Cannot reach server. Please check if the backend is running.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">
      {isAuthenticated ? (
        <Navbar onLogout={handleLogout} showAbout={true} />
      ) : (
        <nav className="bg-white/90 backdrop-blur-lg border-b border-sky-200 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-sky-300 to-cyan-300 p-3 rounded-full shadow-lg">
                <FaMicrophone className="text-white text-xl" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                VoiceAssist
              </span>
            </div>
            <div className="flex items-center space-x-6">
              <Link to="/" className="text-sky-700 hover:text-sky-500 font-medium transition">Home</Link>
              <Link to="/about" className="text-sky-700 hover:text-sky-500 font-medium transition">About</Link>
              <Link to="/contact" className="text-sky-700 hover:text-sky-500 font-medium transition">Contact</Link>
              <Link
                to="/signin"
                className="bg-gradient-to-r from-sky-300 to-cyan-300 text-white px-6 py-2 rounded-xl hover:from-sky-400 hover:to-cyan-400 transition font-semibold shadow-lg hover:shadow-xl"
              >
                Sign In
              </Link>
            </div>
          </div>
        </nav>
      )}

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-sky-300 to-cyan-300 rounded-full mb-6 shadow-xl">
            <FaEnvelope className="text-5xl text-white" />
          </div>
          <h1 className="text-5xl font-bold text-sky-700 mb-4">Get in Touch</h1>
          <p className="text-xl text-sky-600 max-w-2xl mx-auto">
            Have questions about VoiceAssist? We'd love to hear from you! Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-xl p-8 border-2 border-sky-100">
              <h2 className="text-3xl font-bold text-sky-700 mb-6 flex items-center">
                <FaPaperPlane className="mr-3 text-sky-500" />
                Send us a Message
              </h2>

              {/* Success Message */}
              {submitted && successMessage && (
                <div className="mb-6 p-5 bg-green-50 border-2 border-green-200 rounded-xl flex items-start shadow-sm">
                  <FaCheckCircle className="text-green-500 text-2xl mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-green-800 text-lg mb-1">Success!</p>
                    <p className="text-green-700">{successMessage}</p>
                    <p className="text-green-600 text-sm mt-2 flex items-center">
                      <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                      Redirecting to home...
                    </p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-5 bg-rose-50 border-2 border-rose-200 rounded-xl flex items-start shadow-sm">
                  <FaExclamationCircle className="text-rose-500 text-2xl mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-bold text-rose-800 text-lg mb-1">Error</p>
                    <p className="text-rose-700">{error}</p>
                  </div>
                </div>
              )}

              {!submitted && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-sky-800 font-bold mb-2 text-lg">Your Name *</label>
                    <div className="relative">
                      <FaUser className="absolute left-4 top-4 text-sky-400 text-lg" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-4 border-2 border-sky-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 bg-sky-50 text-sky-900 font-medium transition"
                        placeholder="John Doe"
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-sky-800 font-bold mb-2 text-lg">Your Email *</label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-4 top-4 text-sky-400 text-lg" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-4 border-2 border-sky-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 bg-sky-50 text-sky-900 font-medium transition"
                        placeholder="john@example.com"
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Message Input */}
                  <div>
                    <label className="block text-sky-800 font-bold mb-2 text-lg">Your Message *</label>
                    <div className="relative">
                      <FaComment className="absolute left-4 top-4 text-sky-400 text-lg" />
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="6"
                        className="w-full pl-12 pr-4 py-4 border-2 border-sky-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400 bg-sky-50 text-sky-900 font-medium transition resize-none"
                        placeholder="Tell us what's on your mind... (minimum 10 characters)"
                        required
                        minLength={10}
                        disabled={loading}
                      ></textarea>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-sm text-sky-600 font-medium">
                        {formData.message.length} / 10 characters minimum
                      </p>
                      {formData.message.length >= 10 && (
                        <span className="text-sm text-green-600 font-semibold flex items-center">
                          <FaCheckCircle className="mr-1" /> Ready to send
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-sky-400 to-cyan-400 text-white py-4 rounded-xl font-bold text-lg hover:from-sky-500 hover:to-cyan-500 transition flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-2xl transform hover:scale-[1.02]"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane className="mr-3 text-xl" /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}

              {submitted && (
                <div className="text-center py-12">
                  <div className="bg-gradient-to-r from-green-400 to-emerald-400 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                    <FaCheckCircle className="text-white text-5xl" />
                  </div>
                  <h3 className="text-3xl font-bold text-sky-800 mb-4">Message Sent Successfully!</h3>
                  <p className="text-sky-600 text-lg">
                    Thank you for reaching out. We'll get back to you soon!
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Contact Information Card */}
            <div className="bg-white rounded-3xl shadow-xl p-8 border-2 border-sky-100">
              <h3 className="text-2xl font-bold text-sky-700 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start">
                  <div className="bg-gradient-to-r from-sky-300 to-cyan-300 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FaEnvelope className="text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-sky-600 font-semibold mb-1">Email</p>
                    <a 
                      href="mailto:jyothigundemeda@gmail.com" 
                      className="text-sky-800 hover:text-sky-600 font-medium transition break-all"
                    >
                      jyothigundemeda@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start">
                  <div className="bg-gradient-to-r from-cyan-300 to-sky-300 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FaPhone className="text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-sky-600 font-semibold mb-1">Phone</p>
                    <p className="text-sky-800 font-medium">+91 (123) 456-7890</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start">
                  <div className="bg-gradient-to-r from-sky-400 to-cyan-400 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FaMapMarkerAlt className="text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-sky-600 font-semibold mb-1">Location</p>
                    <p className="text-sky-800 font-medium">
                      Kakinada, Andhra Pradesh<br />
                      India
                    </p>
                  </div>
                </div>

                {/* Response Time */}
                <div className="flex items-start">
                  <div className="bg-gradient-to-r from-cyan-400 to-sky-400 p-3 rounded-xl mr-4 flex-shrink-0">
                    <FaClock className="text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-sky-600 font-semibold mb-1">Response Time</p>
                    <p className="text-sky-800 font-medium">
                      Within 24-48 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links Card */}
            <div className="bg-gradient-to-br from-sky-400 to-cyan-400 rounded-3xl shadow-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Quick Links</h3>
              <div className="space-y-3">
                <Link 
                  to="/" 
                  className="block bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 py-3 rounded-xl transition font-medium"
                >
                  🏠 Home
                </Link>
                <Link 
                  to="/about" 
                  className="block bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 py-3 rounded-xl transition font-medium"
                >
                  ℹ️ About Us
                </Link>
                <Link 
                  to="/signin" 
                  className="block bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 py-3 rounded-xl transition font-medium"
                >
                  🔐 Sign In
                </Link>
              </div>
            </div>

            {/* Help Card */}
            <div className="bg-sky-50 rounded-3xl shadow-lg p-8 border-2 border-sky-200">
              <div className="text-center">
                <div className="bg-gradient-to-r from-sky-300 to-cyan-300 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaMicrophone className="text-white text-2xl" />
                </div>
                <h4 className="font-bold text-sky-800 text-lg mb-2">Need Help?</h4>
                <p className="text-sky-700 text-sm mb-4">
                  Check out our documentation or reach out to our support team.
                </p>
                <button className="bg-gradient-to-r from-sky-300 to-cyan-300 text-white px-6 py-2 rounded-xl font-semibold hover:from-sky-400 hover:to-cyan-400 transition shadow-md">
                  View Docs
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-white rounded-3xl shadow-xl p-10 border-2 border-sky-100">
          <h2 className="text-3xl font-bold text-sky-700 mb-8 text-center">Frequently Asked Questions</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: "How do I get started with VoiceAssist?",
                a: "Simply sign up for a free account, and you can start creating tasks using voice commands right away!"
              },
              {
                q: "Is VoiceAssist free to use?",
                a: "Yes! VoiceAssist offers a free tier with all essential features. Premium plans are available for advanced needs."
              },
              {
                q: "What browsers are supported?",
                a: "VoiceAssist works best on Chrome and Edge browsers which have built-in voice recognition support."
              },
              {
                q: "Can I access my tasks on mobile?",
                a: "Absolutely! VoiceAssist is fully responsive and works seamlessly on all devices."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-gradient-to-r from-sky-50 to-cyan-50 p-6 rounded-2xl border-2 border-sky-200">
                <h4 className="font-bold text-sky-800 text-lg mb-2">{faq.q}</h4>
                <p className="text-sky-700">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-8 text-center">
          <Link 
            to="/" 
            className="inline-flex items-center text-sky-600 hover:text-sky-500 font-semibold text-lg transition"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Contact;