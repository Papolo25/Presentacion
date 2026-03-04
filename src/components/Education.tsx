import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, Globe2 } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 px-4 max-w-6xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold mb-12 tracking-tighter uppercase border-l-4 border-white pl-4"
      >
        Education & Certifications
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <GraduationCap size={24} className="text-white" />
            </div>
            <h3 className="text-xl font-bold uppercase tracking-widest">Academic Path</h3>
          </div>
          <div className="space-y-8">
            <div className="border-l-2 border-white/10 pl-6 relative">
              <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-white" />
              <h4 className="font-bold text-lg mb-1">Ingeniero En Ciencias De La Computación</h4>
              <p className="text-white/60 text-sm mb-2">PUCMM (Pontificia Universidad Católica Madre y Maestra)</p>
              <span className="text-xs font-mono bg-white/5 px-2 py-1 rounded border border-white/10">7º Cuatrimestre</span>
            </div>
            <div className="border-l-2 border-white/10 pl-6 relative">
              <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-white/40" />
              <h4 className="font-bold text-lg mb-1">Introducción a la Programación</h4>
              <p className="text-white/60 text-sm">ITLA (Instituto Tecnológico de Las Américas)</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <Globe2 size={24} className="text-white" />
            </div>
            <h3 className="text-xl font-bold uppercase tracking-widest">Languages</h3>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5">
              <div>
                <span className="block font-bold uppercase tracking-widest">Spanish</span>
                <span className="text-xs text-white/50">Native Language</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="w-6 h-1 bg-white rounded-full" />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5">
              <div>
                <span className="block font-bold uppercase tracking-widest">English</span>
                <span className="text-xs text-white/50">C1+ Proficiency</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-6 h-1 bg-white rounded-full" />
                ))}
                <div className="w-6 h-1 bg-white/20 rounded-full" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
