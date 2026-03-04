import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const experienceData = [
  {
    role: "Asistente de operaciones - Programa Supérate",
    company: "Asociación Cibao de Ahorros y Préstamos",
    date: "Nov 2023",
    bullets: [
      "Logística de entrega de tarjetas",
      "Orientación a beneficiarios",
      "Organización de datos"
    ]
  },
  {
    role: "Líder de grupo - Programa Supérate",
    company: "Asociación Cibao de Ahorros y Préstamos",
    date: "Dic 2023",
    bullets: [
      "Supervisión de equipo de logística",
      "Control de calidad de kits",
      "Gestión de materiales y orden"
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 px-4 max-w-4xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold mb-16 tracking-tighter uppercase border-l-4 border-white pl-4"
      >
        Professional Experience
      </motion.h2>
      <div className="relative border-l border-white/10 ml-4 space-y-16">
        {experienceData.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="relative pl-12"
          >
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
            <div className="glass-card p-8 group hover:bg-white/5 transition-colors duration-500">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-widest mb-1">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-white/50 text-sm">
                    <Briefcase size={14} />
                    <span>{exp.company}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-white/40 text-sm font-mono bg-white/5 px-3 py-1 rounded-full border border-white/10">
                  <Calendar size={14} />
                  <span>{exp.date}</span>
                </div>
              </div>
              <ul className="space-y-3">
                {exp.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/70 group-hover:text-white transition-colors">
                    <CheckCircle2 size={16} className="text-white/30 mt-1 shrink-0" />
                    <span className="text-sm leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
