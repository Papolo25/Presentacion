import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Download, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const fullText = "Analytical mindset, detail-oriented, transforming complex ideas into solutions";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative mb-12"
      >
        {/* Circular Glow Frame */}
        <div className="absolute inset-0 rounded-full bg-white/20 blur-3xl animate-pulse" />
        <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-white/20 p-2 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/anthony/400/400" 
            alt="Anthony Rojas" 
            className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>

      <div className="text-center z-10 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-7xl font-bold mb-6 tracking-tighter uppercase"
        >
          Anthony Rojas
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-lg md:text-2xl text-white/60 mb-8 font-mono tracking-widest uppercase"
        >
          Rising Computer Science Engineer
        </motion.p>
        
        <div className="h-16 mb-12">
          <p className="text-sm md:text-lg text-white/80 font-mono leading-relaxed max-w-2xl mx-auto">
            {text}<span className="animate-pulse">|</span>
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button className="neon-hover px-8 py-4 border border-white rounded-full flex items-center gap-3 font-bold uppercase tracking-widest group">
            <Download size={20} className="group-hover:animate-bounce" />
            Download CV
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/20"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
