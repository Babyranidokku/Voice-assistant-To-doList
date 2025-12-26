import React from 'react';
import { Link } from 'react-router-dom';
import { FaMicrophone, FaTasks, FaClock } from 'react-icons/fa';

const Home = () => {
  const scrollToHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-rose-50">

      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
  {/* Logo */}
  <div className="bg-sky-100 p-2 rounded-full">
    <FaMicrophone className="text-sky-500 text-lg" />
  </div>

  {/* App Name */}
  <span className="text-2xl font-semibold text-slate-700 tracking-wide">
    VoiceAssist
  </span>
</div>


            <div className="flex items-center space-x-4">
              <Link className="text-slate-600 hover:text-sky-500" to="/about">About</Link>
              <Link className="text-slate-600 hover:text-sky-500" to="/contact">Contact</Link>
              <Link to="/signin" className="bg-emerald-100 text-emerald-700 px-5 py-2 rounded-xl hover:bg-emerald-200 transition font-medium">
                Sign In
              </Link>
              <Link to="/signup" className="bg-sky-100 text-sky-700 px-5 py-2 rounded-xl hover:bg-sky-200 transition font-medium">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold text-slate-700 mb-6">
          Your Smart Voice Assistant
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-12">
          Manage your daily tasks easily using voice commands. Simple, fast, and hands‑free.
        </p>

        <button
          onClick={scrollToHowItWorks}
          className="bg-sky-100 text-sky-700 px-10 py-4 rounded-full text-lg 
hover:bg-sky-200 transition shadow-sm"
        >
          Learn More
        </button>

        {/* Features */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          {[
            { icon: <FaMicrophone />, title: "Voice Control", color: "sky" },
            { icon: <FaTasks />, title: "Task Management", color: "indigo" },
            { icon: <FaClock />, title: "Time Tracking", color: "rose" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 hover:shadow-md transition"
            >
              <div className={`mx-auto mb-4 w-16 h-16 flex items-center justify-center rounded-full bg-${item.color}-100 text-${item.color}-500 text-3xl`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-700 text-center mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-center text-sm">
                Control everything easily using simple voice commands.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white py-20 border-y border-slate-200">
        <h2 className="text-4xl font-bold text-center text-slate-700 mb-12">
          How It Works
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 px-4">
          {["Sign Up", "Setup Profile", "Speak Tasks", "Stay Organized"].map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-sky-100 flex items-center justify-center text-sky-500 font-bold text-xl mb-4">
                {i + 1}
              </div>
              <h4 className="font-semibold text-slate-700">{step}</h4>
              <p className="text-slate-600 text-sm mt-1">
                Easy and quick process
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-sky-100 via-indigo-100 to-blue-100 py-16 text-center">
        <h2 className="text-4xl font-bold text-slate-700 mb-4">
          Ready to Start?
        </h2>
        <p className="text-slate-600 mb-8 text-lg">
          Create your account and manage tasks using voice.
        </p>
        <Link
          to="/signup"
          className="bg-white text-sky-500 px-12 py-4 rounded-full font-semibold hover:bg-sky-50 transition shadow-sm"
        >
          Create Account
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 py-8 text-center text-slate-600 border-t border-slate-200">
        <p>&copy; 2025 VoiceAssist. All rights reserved.</p>
        <p className="mt-2">
          <a href="mailto:jyothigundemeda@gmail.com" className="hover:text-sky-500">
            jyothigundemeda@gmail.com
          </a>
        </p>
      </footer>

      {/* Floating Button */}
      <Link
        to="/signup"
        className="fixed bottom-6 right-6 
bg-sky-100 text-sky-700 
px-6 py-3 rounded-full 
shadow-md hover:bg-sky-200 transition"
      >
        Sign Up →
      </Link>

    </div>
  );
};

export default Home;
