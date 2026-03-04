import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const Terminal: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ type: 'input' | 'output'; content: string }[]>([
    { type: 'output', content: 'Welcome to Anthony\'s Terminal. Type "help" for commands.' }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { type: 'input' as const, content: input }];

    switch (cmd) {
      case 'help':
        newHistory.push({ type: 'output', content: 'Available commands: about, contact, skills, clear, help' });
        break;
      case 'about':
        newHistory.push({ type: 'output', content: 'Anthony Rojas - Rising Computer Science Engineer at PUCMM. Focused on solving complex problems with code.' });
        break;
      case 'contact':
        newHistory.push({ type: 'output', content: 'Phone: 829-805-8003 | Email: anthonyrojasdominguez@gmail.com' });
        break;
      case 'skills':
        newHistory.push({ type: 'output', content: 'Python, Java, C, C++, Logic, Data Structures, Web Dev' });
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      default:
        newHistory.push({ type: 'output', content: `Command not found: ${cmd}. Type "help" for assistance.` });
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="w-full max-w-3xl mx-auto glass-card overflow-hidden shadow-2xl mb-20"
    >
      <div className="bg-white/10 px-4 py-2 flex items-center gap-2 border-bottom border-white/10">
        <TerminalIcon size={16} className="text-white/60" />
        <span className="text-xs font-bold uppercase tracking-widest text-white/60">Interactive Console</span>
        <div className="flex gap-1.5 ml-auto">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
      </div>
      <div 
        ref={scrollRef}
        className="p-6 h-64 overflow-y-auto font-mono text-sm space-y-2 bg-black/40"
      >
        {history.map((item, i) => (
          <div key={i} className={item.type === 'input' ? 'flex items-center gap-2' : 'text-white/70 ml-6'}>
            {item.type === 'input' && <ChevronRight size={14} className="text-white/40" />}
            <span className={item.type === 'input' ? 'text-white' : ''}>{item.content}</span>
          </div>
        ))}
        <form onSubmit={handleCommand} className="flex items-center gap-2">
          <ChevronRight size={14} className="text-white/40" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-transparent border-none outline-none flex-1 text-white"
            autoFocus
            spellCheck={false}
          />
        </form>
      </div>
    </motion.div>
  );
};

export default Terminal;
