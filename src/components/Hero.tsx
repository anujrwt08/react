
import React, { useState, useEffect } from 'react';
import { Terminal, Shield, Lock, Zap } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "Cybersecurity & Digital Forensics Student";

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Matrix Background Effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="matrix-bg h-full w-full"></div>
      </div>
      
      {/* Floating Icons */}
      <div className="absolute inset-0 overflow-hidden">
        <Shield className="absolute top-20 left-10 text-green-400/20 animate-pulse" size={40} />
        <Lock className="absolute top-40 right-20 text-green-400/20 animate-pulse" size={30} />
        <Terminal className="absolute bottom-40 left-20 text-green-400/20 animate-pulse" size={35} />
        <Zap className="absolute bottom-20 right-40 text-green-400/20 animate-pulse" size={25} />
      </div>

      <div className="text-center z-10 max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <div className="inline-flex items-center space-x-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-6">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-green-400 text-sm">System Online</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-green-400 bg-clip-text text-transparent">
            Anuj Rawat
          </h1>
          
          <div className="h-16 flex items-center justify-center">
            <h2 className="text-xl md:text-2xl text-green-400 font-mono">
              {displayText}
              <span className="animate-pulse">|</span>
            </h2>
          </div>
        </div>

        <p className="text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
          Passionate about protecting digital assets and exploring the depths of cybersecurity. 
          Specialized in penetration testing, network security, and threat analysis.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="border border-green-500 text-green-400 hover:bg-green-500/10 font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:scale-105"
          >
            View Projects
          </button>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="border border-green-500 text-green-400 hover:bg-green-500/10 font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:scale-105"
          >
            Contact Me
          </button>
          <a href="/Anuj_Rawat_Resume.pdf" target="_blank">
          <button 
            className="border border-green-500 text-green-400 hover:bg-green-500/10 font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:scale-105"
            //to change the button bg color 
            // className="border border-green-500 text-green-400 hover:bg-green-500/10 font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:scale-105"   this will make the bg green 
          >
            Resume
          </button>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-green-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-green-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
