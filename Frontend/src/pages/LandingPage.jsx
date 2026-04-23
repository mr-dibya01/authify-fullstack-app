import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, User, CheckCircle, ArrowRight } from 'lucide-react';

/**
 * Modern SaaS Landing Page
 * Style: Minimalist, Soft UI, Glassmorphism
 */

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-lg" />
        <span className="font-bold text-xl tracking-tight text-gray-900">AuthFlow</span>
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
        <a href="#features" className="hover:text-purple-600 transition-colors">Features</a>
        <a href="#preview" className="hover:text-purple-600 transition-colors">Preview</a>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-sm font-semibold text-gray-700 hover:text-gray-900">Login</button>
        <button className="bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-all shadow-lg shadow-gray-200">
          Sign Up
        </button>
      </div>
    </div>
  </nav>
);

const HeroSection = () => {
  return (
    <section className="pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] text-gray-900 mb-6">
            Build Your Digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500">
              Identity Effortlessly
            </span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
            Create your account, manage your profile, and stay secure with modern 
            authentication protocols designed for the next generation of web apps.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-semibold flex items-center gap-2 hover:scale-105 transition-transform shadow-xl shadow-gray-200">
              Get Started <ArrowRight size={18} />
            </button>
            <button className="px-8 py-4 bg-white border border-gray-200 text-gray-900 rounded-2xl font-semibold hover:bg-gray-50 transition-colors">
              Live Demo
            </button>
          </div>
        </motion.div>

        {/* Right Animation */}
        <div className="relative flex justify-center items-center">
          {/* Background Blobs */}
          <div className="absolute w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30 -top-10 -right-10 animate-pulse" />
          <div className="absolute w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-30 -bottom-10 -left-10 animate-pulse delay-700" />

          {/* 3D Visual Concept */}
          <div className="relative w-full max-w-[500px] h-[400px]">
            {/* Input Data Box */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-0 left-0 p-4 bg-white/80 backdrop-blur-xl border border-white rounded-2xl shadow-2xl z-20"
            >
              <div className="flex gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
              </div>
              <div className="space-y-2">
                <div className="w-32 h-2 bg-gray-100 rounded" />
                <div className="w-24 h-2 bg-gray-100 rounded" />
              </div>
            </motion.div>

            {/* Main Profile Card */}
            <motion.div 
              initial={{ rotateY: 20, rotateX: 10 }}
              className="absolute inset-0 m-auto w-72 h-96 bg-white border border-gray-100 rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] flex flex-col items-center justify-center p-8 z-10"
            >
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-100 to-pink-100 mb-6 flex items-center justify-center border-4 border-white shadow-inner">
                <User size={40} className="text-purple-600" />
              </div>
              <div className="w-40 h-4 bg-gray-100 rounded-full mb-3" />
              <div className="w-28 h-3 bg-gray-50 rounded-full mb-8" />
              <div className="grid grid-cols-3 gap-2 w-full">
                {[1,2,3].map(i => <div key={i} className="h-8 bg-gray-50 rounded-lg" />)}
              </div>
            </motion.div>

            {/* Success Icon Floating */}
            <motion.div 
              animate={{ 
                scale: [1, 1.1, 1],
                y: [0, 20, 0]
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute bottom-10 right-0 p-4 bg-white rounded-3xl shadow-xl z-20 flex items-center gap-3 border border-emerald-50"
            >
              <div className="bg-emerald-100 p-2 rounded-full">
                <CheckCircle className="text-emerald-500" size={24} />
              </div>
              <span className="font-bold text-gray-800">Verified</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "Secure Authentication",
      desc: "Enterprise-grade JWT implementation with automated token refreshing.",
      icon: <Shield className="text-purple-600" />,
      color: "bg-purple-50"
    },
    {
      title: "Fast API Performance",
      desc: "Optimized response times under 50ms for a seamless user experience.",
      icon: <Zap className="text-blue-600" />,
      color: "bg-blue-50"
    },
    {
      title: "Profile Management",
      desc: "Comprehensive dashboard for users to manage metadata and security.",
      icon: <User className="text-pink-600" />,
      color: "bg-pink-50"
    }
  ];

  return (
    <section id="features" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Core Features</h2>
        <p className="text-gray-600">Everything you need to handle identity in one SDK.</p>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <motion.div 
            whileHover={{ y: -10 }}
            key={i} 
            className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition-all"
          >
            <div className={`w-14 h-14 ${f.color} rounded-2xl flex items-center justify-center mb-6`}>
              {f.icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">{f.title}</h3>
            <p className="text-gray-600 leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const ProfilePreview = () => (
  <section id="preview" className="py-24 px-6">
    <div className="max-w-4xl mx-auto bg-gradient-to-br from-purple-600 to-indigo-700 rounded-[3rem] p-1 shadow-2xl">
      <div className="bg-white rounded-[2.8rem] p-10 md:p-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <User size={200} />
        </div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="w-32 h-32 rounded-full border-4 border-purple-100 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop" 
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold text-gray-900">Alex Rivers</h3>
            <p className="text-purple-600 font-medium mb-4">alex.rivers@design.com</p>
            <p className="text-gray-500 max-w-sm mb-6">
              Full-stack designer building immersive digital experiences. 
              Lover of clean code and minimal interfaces.
            </p>
            <div className="flex gap-3 justify-center md:justify-start">
              <span className="px-4 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">Designer</span>
              <span className="px-4 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">Developer</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-gray-100 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-gray-900 rounded shadow-sm" />
        <span className="font-bold text-gray-900">AuthFlow</span>
      </div>
      <p className="text-gray-400 text-sm">© 2024 AuthFlow Inc. All rights reserved.</p>
      <div className="flex gap-6 text-gray-500 text-sm">
        <a href="#" className="hover:text-gray-900">Terms</a>
        <a href="#" className="hover:text-gray-900">Privacy</a>
        <a href="#" className="hover:text-gray-900">Github</a>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-purple-100 selection:text-purple-900">
      <Navbar />
      <HeroSection />
      <Features />
      <ProfilePreview />
      <Footer />
    </div>
  );
}