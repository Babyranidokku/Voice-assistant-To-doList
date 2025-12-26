import React from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaEnvelope, FaMicrophone, FaTasks, FaUserCheck, FaShieldAlt, FaClock, FaMobile, FaRocket } from 'react-icons/fa';
import Navbar from './Navbar';
import jyotiImg from '../assets/team/jyoti.jpg';
import babyraniImg from '../assets/team/babyrani.jpg';
import poojithaImg from '../assets/team/poojitha.jpg';
import suvaranaImg from '../assets/team/suvarna.jpg';
import gayatriImg from '../assets/team/gayatri.jpg';

const About = () => {
  const isAuthenticated = localStorage.getItem('token');
  const handleLogout = () => {};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">

      {/* Navbar – ALWAYS Visible */}
      {isAuthenticated ? (
        <Navbar onLogout={handleLogout} showAbout={false} showLogout={false} />
      ) : (
        <nav className="bg-white/90 backdrop-blur-lg border-b border-sky-200 shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-sky-300 to-cyan-300 p-3 rounded-full shadow-lg">
                <FaMicrophone className="text-white text-xl" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                VoiceAssist
              </span>
            </div>

            {/* Nav Links */}
            <div className="flex items-center space-x-6">
              <Link to="/" className="text-sky-700 hover:text-sky-500 font-medium transition">Home</Link>
              <Link to="/contact" className="text-sky-700 hover:text-sky-500 font-medium transition">Contact</Link>
              <Link to="/about" className="text-sky-700 hover:text-sky-500 font-medium transition">About</Link>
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

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-sky-400 to-cyan-400 rounded-3xl shadow-2xl p-12 mb-12 text-white">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h1 className="text-5xl font-bold mb-4">About VoiceAssist</h1>
              <p className="text-xl text-sky-50 mb-6">
                Revolutionizing task management with the power of voice technology
              </p>
              <div className="flex items-center gap-4">
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                  <FaMicrophone className="text-4xl" />
                </div>
                <div>
                  <p className="font-bold text-lg">Voice-Powered</p>
                  <p className="text-sky-100">Hands-free task management</p>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border-2 border-white/30">
                <div className="bg-gradient-to-br from-sky-300 to-cyan-300 rounded-xl p-8 text-center">
                  <FaTasks className="text-6xl text-white mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Smart Task Management</h3>
                  <p className="text-sky-50">Organize your day effortlessly with voice commands</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* What is VoiceAssist */}
        <div className="bg-white rounded-3xl shadow-lg p-10 mb-12 border-2 border-sky-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-sky-300 to-cyan-300 p-3 rounded-full">
              <FaRocket className="text-white text-2xl" />
            </div>
            <h2 className="text-4xl font-bold text-sky-700">What is VoiceAssist?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-lg text-sky-900 mb-4 leading-relaxed">
                VoiceAssist is a cutting-edge voice-enabled task management application designed 
                to transform how you organize your daily activities. By leveraging advanced voice 
                recognition technology, we've created an intuitive platform that understands natural 
                language commands.
              </p>

              <p className="text-lg text-sky-900 mb-4 leading-relaxed">
                Whether you're multitasking, driving, cooking, or simply prefer hands-free interaction, 
                VoiceAssist adapts to your lifestyle. Say goodbye to typing and tapping – just speak 
                your tasks, and we'll handle the rest.
              </p>

              <p className="text-lg text-sky-900 leading-relaxed">
                Built with modern web technologies and a focus on user experience, VoiceAssist 
                combines powerful functionality with an elegant, easy-to-use interface. Your productivity 
                companion for the voice-first era.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-sky-50 to-cyan-50 p-6 rounded-2xl border-2 border-sky-200">
                <div className="flex items-start gap-4">
                  <div className="bg-sky-300 p-3 rounded-xl">
                    <FaMicrophone className="text-white text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sky-800 text-lg mb-2">Natural Voice Commands</h4>
                    <p className="text-sky-700">Speak naturally - no rigid syntax or complex commands required</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-sky-50 to-cyan-50 p-6 rounded-2xl border-2 border-sky-200">
                <div className="flex items-start gap-4">
                  <div className="bg-cyan-300 p-3 rounded-xl">
                    <FaClock className="text-white text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sky-800 text-lg mb-2">Smart Categorization</h4>
                    <p className="text-sky-700">Automatically organizes tasks by today, tomorrow, and beyond</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-sky-50 to-cyan-50 p-6 rounded-2xl border-2 border-sky-200">
                <div className="flex items-start gap-4">
                  <div className="bg-sky-400 p-3 rounded-xl">
                    <FaMobile className="text-white text-2xl" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sky-800 text-lg mb-2">Cross-Platform Access</h4>
                    <p className="text-sky-700">Access your tasks from any device, anywhere, anytime</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="bg-white rounded-3xl shadow-lg p-10 mb-12 border-2 border-sky-100">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-r from-sky-300 to-cyan-300 p-3 rounded-full">
              <FaTasks className="text-white text-2xl" />
            </div>
            <h2 className="text-4xl font-bold text-sky-700">Key Features</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <FaMicrophone />,
                title: "Voice-Based Task Creation",
                desc: "Create tasks instantly using natural voice commands. Just say 'Add task meeting at 3 PM' and it's done!",
                color: "from-sky-300 to-cyan-300"
              },
              {
                icon: <FaClock />,
                title: "Automatic Date Categorization",
                desc: "Tasks are intelligently sorted into Today, Tomorrow, and Previous categories for better organization.",
                color: "from-cyan-300 to-sky-300"
              },
              {
                icon: <FaTasks />,
                title: "Clean Task Dashboard",
                desc: "View all your tasks at a glance with a beautiful, intuitive interface designed for productivity.",
                color: "from-sky-400 to-cyan-400"
              },
              {
                icon: <FaUserCheck />,
                title: "User Profile Management",
                desc: "Personalize your account with profile information, age, employment status, and profile picture.",
                color: "from-cyan-400 to-sky-400"
              },
              {
                icon: <FaShieldAlt />,
                title: "Secure Authentication",
                desc: "Your data is protected with industry-standard JWT authentication and encrypted storage.",
                color: "from-sky-300 to-cyan-300"
              },
              {
                icon: <FaRocket />,
                title: "Real-Time Synchronization",
                desc: "All changes sync instantly across your devices. Update on mobile, see it on desktop immediately.",
                color: "from-cyan-300 to-sky-300"
              }
            ].map((feature, i) => (
              <div key={i} className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-2xl p-6 border-2 border-sky-200 hover:shadow-xl transition-all hover:scale-105">
                <div className={`bg-gradient-to-r ${feature.color} p-4 rounded-xl w-fit mb-4`}>
                  <div className="text-white text-3xl">{feature.icon}</div>
                </div>
                <h3 className="font-bold text-sky-800 text-xl mb-3">{feature.title}</h3>
                <p className="text-sky-700 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-gradient-to-r from-sky-100 to-cyan-100 rounded-3xl shadow-lg p-10 mb-12 border-2 border-sky-200">
          <h2 className="text-4xl font-bold text-sky-800 mb-8 text-center">How It Works</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition">
              <div className="bg-gradient-to-r from-sky-300 to-cyan-300 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold text-sky-800 text-xl mb-3">Speak Your Command</h3>
              <p className="text-sky-700 leading-relaxed">
                Click the microphone button and say your task naturally. "Add task yoga at 6 AM tomorrow"
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition">
              <div className="bg-gradient-to-r from-cyan-300 to-sky-300 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold text-sky-800 text-xl mb-3">AI Understands & Processes</h3>
              <p className="text-sky-700 leading-relaxed">
                Our intelligent system parses your voice, extracts the task name, time, and date automatically
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition">
              <div className="bg-gradient-to-r from-sky-400 to-cyan-400 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold text-sky-800 text-xl mb-3">Task Created Instantly</h3>
              <p className="text-sky-700 leading-relaxed">
                Your task appears in the correct category, ready to help you stay organized and productive
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-3xl shadow-lg p-10 border-2 border-sky-100 mb-12">
          <div className="flex items-center gap-3 mb-10 justify-center">
            <div className="bg-gradient-to-r from-sky-300 to-cyan-300 p-3 rounded-full">
              <FaUserCheck className="text-white text-2xl" />
            </div>
            <h2 className="text-4xl font-bold text-sky-700">Meet Our Team</h2>
          </div>

          <p className="text-center text-lg text-sky-700 mb-10 max-w-3xl mx-auto">
            A passionate group of developers and designers dedicated to making task management 
            effortless through innovative voice technology. Each member brings unique expertise 
            to create the best possible experience for our users.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Jyoti - Team Lead */}
            <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-2xl p-6 border-2 border-sky-200 text-center hover:shadow-xl transition-all hover:scale-105">
              <img
                src={jyotiImg}
                alt="Jyoti"
                className="w-28 h-28 mx-auto rounded-full object-cover mb-4 border-4 border-sky-300 shadow-lg"
              />
              <h3 className="font-bold text-sky-800 text-lg">Jyoti</h3>
              <p className="text-sm text-sky-600 font-semibold mb-3">🏆 Team Lead</p>
              <p className="text-sm text-sky-700 mb-4 leading-relaxed">
                Orchestrates project planning, backend integration, authentication systems, 
                and coordinates team efforts for seamless development.
              </p>
              <div className="flex justify-center space-x-3">
                <a href="#" className="bg-sky-300 p-2 rounded-lg text-white hover:bg-sky-400 transition">
                  <FaLinkedin />
                </a>
                <a href="#" className="bg-cyan-300 p-2 rounded-lg text-white hover:bg-cyan-400 transition">
                  <FaEnvelope />
                </a>
              </div>
            </div>

            {/* Baby Rani - Frontend Developer */}
            <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-2xl p-6 border-2 border-sky-200 text-center hover:shadow-xl transition-all hover:scale-105">
              <img
                src={babyraniImg}
                alt="Baby Rani"
                className="w-28 h-28 mx-auto rounded-full object-cover mb-4 border-4 border-cyan-300 shadow-lg"
              />
              <h3 className="font-bold text-sky-800 text-lg">Baby Rani</h3>
              <p className="text-sm text-sky-600 font-semibold mb-3">⚙️ Backend Developer</p>
              <p className="text-sm text-sky-700 mb-4 leading-relaxed">
                Builds robust APIs, designs database schemas, and implements complex 
                task management logic with MongoDB and Express.js.
              </p>
              <div className="flex justify-center space-x-3">
                <a href="#" className="bg-sky-300 p-2 rounded-lg text-white hover:bg-sky-400 transition">
                  <FaLinkedin />
                </a>
                <a href="#" className="bg-cyan-300 p-2 rounded-lg text-white hover:bg-cyan-400 transition">
                  <FaEnvelope />
                </a>
              </div>
            </div>

            {/* Poojitha - Backend Developer */}
            <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-2xl p-6 border-2 border-sky-200 text-center hover:shadow-xl transition-all hover:scale-105">
              <img
                src={poojithaImg}
                alt="Poojitha"
                className="w-28 h-28 mx-auto rounded-full object-cover mb-4 border-4 border-sky-400 shadow-lg"
              />
              <h3 className="font-bold text-sky-800 text-lg">Poojitha</h3>
              <p className="text-sm text-sky-600 font-semibold mb-3">🎨frontend Developer</p>
              <p className="text-sm text-sky-700 mb-4 leading-relaxed">
                Crafts beautiful, responsive UIs using Tailwind CSS. Designs Home & About 
                pages with focus on modern aesthetics and user experience.
              </p>
              <div className="flex justify-center space-x-3">
                <a href="#" className="bg-sky-300 p-2 rounded-lg text-white hover:bg-sky-400 transition">
                  <FaLinkedin />
                </a>
                <a href="#" className="bg-cyan-300 p-2 rounded-lg text-white hover:bg-cyan-400 transition">
                  <FaEnvelope />
                </a>
              </div>
            </div>

            {/* Suvarana - Voice Developer */}
            <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-2xl p-6 border-2 border-sky-200 text-center hover:shadow-xl transition-all hover:scale-105">
              <img
                src={suvaranaImg}
                alt="Suvarana"
                className="w-28 h-28 mx-auto rounded-full object-cover mb-4 border-4 border-cyan-400 shadow-lg"
              />
              <h3 className="font-bold text-sky-800 text-lg">Suvarana</h3>
              <p className="text-sm text-sky-600 font-semibold mb-3">🎤 Voice Feature Developer</p>
              <p className="text-sm text-sky-700 mb-4 leading-relaxed">
                Integrates Web Speech API, develops natural language processing for 
                voice commands, and optimizes speech recognition accuracy.
              </p>
              <div className="flex justify-center space-x-3">
                <a href="#" className="bg-sky-300 p-2 rounded-lg text-white hover:bg-sky-400 transition">
                  <FaLinkedin />
                </a>
                <a href="#" className="bg-cyan-300 p-2 rounded-lg text-white hover:bg-cyan-400 transition">
                  <FaEnvelope />
                </a>
              </div>
            </div>

            {/* Gayatri - Testing */}
            <div className="bg-gradient-to-br from-sky-50 to-cyan-50 rounded-2xl p-6 border-2 border-sky-200 text-center hover:shadow-xl transition-all hover:scale-105">
              <img
                src={gayatriImg}
                alt="Gayatri"
                className="w-28 h-28 mx-auto rounded-full object-cover mb-4 border-4 border-sky-300 shadow-lg"
              />
              <h3 className="font-bold text-sky-800 text-lg">Gayatri</h3>
              <p className="text-sm text-sky-600 font-semibold mb-3">🔍 Testing & Documentation</p>
              <p className="text-sm text-sky-700 mb-4 leading-relaxed">
                Ensures quality through comprehensive testing, identifies bugs, 
                and creates detailed documentation for developers and users.
              </p>
              <div className="flex justify-center space-x-3">
                <a href="#" className="bg-sky-300 p-2 rounded-lg text-white hover:bg-sky-400 transition">
                  <FaLinkedin />
                </a>
                <a href="#" className="bg-cyan-300 p-2 rounded-lg text-white hover:bg-cyan-400 transition">
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gradient-to-br from-sky-400 to-cyan-400 rounded-3xl p-10 text-white shadow-2xl">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full w-fit mb-6">
              <FaRocket className="text-3xl" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-sky-50 leading-relaxed mb-4">
              To revolutionize task management by making it simple, efficient, and accessible 
              through intelligent voice technology. We believe productivity tools should adapt 
              to you, not the other way around.
            </p>
            <p className="text-lg text-sky-50 leading-relaxed">
              By eliminating barriers between thought and action, we help users focus on what 
              truly matters – accomplishing their goals and living their best lives.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-400 to-sky-400 rounded-3xl p-10 text-white shadow-2xl">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full w-fit mb-6">
              <FaTasks className="text-3xl" />
            </div>
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-lg text-sky-50 leading-relaxed mb-4">
              We envision a future where task management is completely hands-free, intuitive, 
              and seamlessly integrated into daily life. Voice-first interfaces will become 
              the standard, not the exception.
            </p>
            <p className="text-lg text-sky-50 leading-relaxed">
              VoiceAssist aims to be the leading platform that empowers millions to achieve 
              more with less effort, making productivity accessible to everyone, everywhere.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-3xl shadow-2xl p-12 text-center border-2 border-sky-100">
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-sky-300 to-cyan-300 p-4 rounded-full w-fit mx-auto mb-6">
              <FaMicrophone className="text-white text-4xl" />
            </div>
            <h2 className="text-4xl font-bold text-sky-800 mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-sky-700 mb-8 leading-relaxed">
              Join thousands of users who are already managing their tasks effortlessly with voice commands. 
              Experience the future of productivity today!
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                to="/signin"
                className="bg-gradient-to-r from-sky-400 to-cyan-400 text-white px-8 py-4 rounded-xl hover:from-sky-500 hover:to-cyan-500 transition font-bold text-lg shadow-lg hover:shadow-2xl"
              >
                Get Started Free
              </Link>
              <Link
                to="/contact"
                className="bg-sky-100 text-sky-700 px-8 py-4 rounded-xl hover:bg-sky-200 transition font-bold text-lg border-2 border-sky-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;