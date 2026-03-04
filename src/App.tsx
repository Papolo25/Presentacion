import React, { Suspense } from 'react';
import MatrixBackground from './components/MatrixBackground';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Terminal from './components/Terminal';
import { motion, useScroll, useSpring } from 'motion/react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen selection:bg-white selection:text-black">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-white z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Background */}
      <MatrixBackground />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero />
        
        <div className="max-w-7xl mx-auto space-y-32 pb-32">
          <Skills />
          <Experience />
          <Education />
          
          <section id="terminal" className="py-20 px-4">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-bold mb-12 tracking-tighter uppercase border-l-4 border-white pl-4 max-w-3xl mx-auto"
            >
              Interactive Console
            </motion.h2>
            <Terminal />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/10 bg-black/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold uppercase tracking-tighter mb-2">Anthony Rojas</h2>
            <p className="text-white/40 text-sm font-mono">Computer Science Engineer © 2026</p>
          </div>
          <div className="flex gap-8 text-sm font-mono uppercase tracking-widest text-white/60">
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#education" className="hover:text-white transition-colors">Education</a>
            <a href="#terminal" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

