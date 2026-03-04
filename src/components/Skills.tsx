import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, Database, Cpu, Terminal, Layers, Layout } from 'lucide-react';

const skills = [
  {
    name: 'Python',
    icon: <Terminal size={24} />,
    snippet: 'def solve(problem):\n  return solution',
    color: 'text-blue-400',
    grid: 'md:col-span-2 md:row-span-1'
  },
  {
    name: 'Java',
    icon: <Cpu size={24} />,
    snippet: 'public class Main {\n  public static void main(String[] args) {}\n}',
    color: 'text-red-400',
    grid: 'md:col-span-1 md:row-span-1'
  },
  {
    name: 'C',
    icon: <Code2 size={24} />,
    snippet: '#include <stdio.h>\nint main() {\n  return 0;\n}',
    color: 'text-gray-400',
    grid: 'md:col-span-1 md:row-span-2'
  },
  {
    name: 'C++',
    icon: <Layers size={24} />,
    snippet: '#include <iostream>\nint main() {\n  std::cout << "Hello";\n}',
    color: 'text-blue-500',
    grid: 'md:col-span-2 md:row-span-1'
  },
  {
    name: 'Logic',
    icon: <Database size={24} />,
    snippet: 'P ∧ Q ⇒ R',
    color: 'text-purple-400',
    grid: 'md:col-span-1 md:row-span-1'
  },
  {
    name: 'Technical Projects',
    icon: <Layout size={24} />,
    snippet: 'git commit -m "Initial commit"',
    color: 'text-green-400',
    grid: 'md:col-span-2 md:row-span-1'
  }
];

const Skills: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="skills" className="py-20 px-4 max-w-6xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-bold mb-12 tracking-tighter uppercase border-l-4 border-white pl-4"
      >
        Core Competencies
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px]">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`glass-card p-6 relative group cursor-default overflow-hidden ${skill.grid}`}
          >
            <div className="flex flex-col h-full justify-between">
              <div className={`transition-all duration-300 ${hoveredIndex === index ? 'opacity-0' : 'opacity-100'}`}>
                <div className={`${skill.color} mb-4`}>{skill.icon}</div>
                <h3 className="text-xl font-bold uppercase tracking-widest">{skill.name}</h3>
              </div>
              
              <AnimatePresence>
                {hoveredIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute inset-0 p-6 bg-white/5 flex flex-col justify-center"
                  >
                    <div className="text-xs font-mono text-white/50 mb-2 uppercase tracking-widest">Snippet:</div>
                    <pre className="text-xs font-mono text-white/90 whitespace-pre-wrap leading-relaxed">
                      {skill.snippet}
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 group-hover:bg-white transition-colors duration-500" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
