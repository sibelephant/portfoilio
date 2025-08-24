import React, { useState, useEffect } from 'react';
import { ChevronDown, Download, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo, contactInfo } from '../data/portfolio';

const Hero: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    'Full Stack Developer',
    'React Specialist',
    'Problem Solver',
    "Gopher"
  ];

  useEffect(() => {
    const currentTitle = titles[currentIndex];
    const shouldDelete = displayText === currentTitle && !isDeleting;
    const shouldStartNext = displayText === '' && isDeleting;

    if (shouldDelete) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }

    if (shouldStartNext) {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setDisplayText(currentTitle.slice(0, displayText.length - 1));
      } else {
        setDisplayText(currentTitle.slice(0, displayText.length + 1));
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, titles]);

  const scrollToNext = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900"
    >
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/10 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <img
            src={personalInfo.avatar}
            alt={personalInfo.name}
            className="w-32 h-32 mx-auto rounded-full border-4 border-white/20 shadow-xl mb-8 animate-pulse"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            {personalInfo.name}
          </span>
        </h1>

        <div className="text-2xl md:text-4xl text-white/90 mb-8 h-16 flex items-center justify-center">
          <span className="border-r-2 border-cyan-400 pr-1 animate-pulse">
            {displayText}
          </span>
        </div>

        <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
          {personalInfo.bio}
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 flex items-center gap-2 shadow-xl">
            <Download size={20} />
            Download Resume
          </button>

          <div className="flex gap-4">
            <a
              href={contactInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-sm rounded-lg text-white hover:bg-white/20 transition-all duration-200 hover:scale-110"
            >
              <Github size={24} />
            </a>
            <a
              href={contactInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-sm rounded-lg text-white hover:bg-white/20 transition-all duration-200 hover:scale-110"
            >
              <Linkedin size={24} />
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="p-3 bg-white/10 backdrop-blur-sm rounded-lg text-white hover:bg-white/20 transition-all duration-200 hover:scale-110"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>

        <button
          onClick={scrollToNext}
          className="text-white/60 hover:text-white transition-colors duration-200 animate-bounce"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;