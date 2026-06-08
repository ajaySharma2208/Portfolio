import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaChevronLeft } from 'react-icons/fa';
import weatherImg from '../assets/weather_dashboard.png';

const ProjectWeather = () => {
  const techStack = [
    { name: 'JavaScript ES6+', desc: 'Handles async API fetch requests, parses returned JSON payloads, and manipulates the DOM dynamically.' },
    { name: 'OpenWeather API', desc: 'External RESTful service queried to retrieve real-time location metrics, temperatures, wind, and forecast conditions.' },
    { name: 'CSS3 & Flexbox/Grid', desc: 'Styles custom card nodes, colorizes status cards based on weather condition variables, and controls element spacing.' },
    { name: 'HTML5 Geolocation', desc: 'Queries the user device GPS coordinates locally to fetch local weather without manual search text entry.' }
  ];

  const features = [
    { title: 'Real-Time Location Queries', desc: 'Recruiters can search any city globally to fetch live temperature readings, humidity logs, and weather details instantly.' },
    { title: 'GPS Location Autoload', desc: 'With a single click, users can permit location coordinates access to load local temperature updates immediately.' },
    { title: 'Detailed Wind & Humidity Tracking', desc: 'Displays comprehensive wind speed vectors, atmospheric humidity percentages, and visual icons representing current conditions.' },
    { title: 'Responsive Mobile UI', desc: 'Polished layouts that adjust fluidly between mobile viewport screens, tablets, and desktop displays.' }
  ];

  return (
    <section className="py-8 bg-bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm font-semibold mb-8"
        >
          <FaChevronLeft size={12} />
          Back to Projects
        </Link>

        {/* Hero Section */}
        <div className="mb-12">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
            Web Application
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-200 mt-2">
            Weather Forecast Application
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-sky-500 mt-4 rounded-full"></div>
        </div>

        {/* Main Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Block: Description, Tech, Features */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Overview */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-200 border-b border-white/5 pb-2">
                Project Overview
              </h2>
              <p className="text-slate-400 leading-relaxed text-base">
                The Weather Forecast Application is a modern responsive web portal built to supply instant, real-time meteorological metrics. Communicating directly with the OpenWeather API service, it delivers accurate stats on current air temperatures, humidity percentages, and wind speeds.
              </p>
              <p className="text-slate-400 leading-relaxed text-base">
                The core focus of this application was asynchronous JavaScript execution, REST API communications, error payload handling (e.g. invalid city names), and clean visual styling that updates the browser display without layout reloads.
              </p>
            </div>

            {/* Key Features */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-200 border-b border-white/5 pb-2">
                Key Features & Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feat, idx) => (
                  <div key={idx} className="p-5 rounded-xl bg-card-dark border border-white/5">
                    <h3 className="font-bold text-cyan-400 text-base mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Details */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-200 border-b border-white/5 pb-2">
                Technical Architecture
              </h2>
              <div className="space-y-4">
                {techStack.map((tech, idx) => (
                  <div key={idx} className="flex gap-4 items-start p-4 rounded-xl bg-card-dark/40 border border-white/5">
                    <span className="px-2 py-1 rounded bg-slate-900 border border-white/5 text-cyan-400 font-mono text-xs mt-0.5 whitespace-nowrap">
                      {tech.name}
                    </span>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                      {tech.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Block: Screenshots & Links */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Screenshot Card */}
            <div className="rounded-2xl bg-card-dark border border-white/5 overflow-hidden shadow-2xl p-4 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Application Screenshot
              </h3>
              
              <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-900 border border-white/5">
                <img
                  src={weatherImg}
                  alt="Weather Forecast Application UI Screenshot Mockup"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <p className="text-xs text-slate-500 text-center leading-relaxed italic">
                Figure 1: Responsive mobile and desktop glassmorphic panels visualizing temperature trends, humidity readings, and search widgets.
              </p>
            </div>

            {/* Action Card */}
            <div className="p-6 rounded-2xl bg-card-dark border border-white/5 space-y-4 shadow-xl">
              <h3 className="font-bold text-slate-200 text-base">
                Deployment Coordinates
              </h3>
              
              <div className="flex flex-col gap-3">
                <a
                  href="https://github.com/ajaySharma2208"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-950 border border-white/10 hover:border-cyan-400/30 text-white font-bold py-3 px-6 rounded-xl transition-all"
                >
                  <FaGithub size={18} />
                  View GitHub Source
                </a>
                
                <button
                  onClick={() => alert("Note: Web weather portal. Hosting package ready for deployment to Vercel/Netlify!")}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-600 hover:to-sky-600 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-glow hover:shadow-cyan-500/15 cursor-pointer"
                >
                  <FaExternalLinkAlt size={16} />
                  Launch Live Demo
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ProjectWeather;
