import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon } from 'lucide-react';
import {
  personalInfo,
  aboutContent,
  skillCategories,
  projects,
  educationTimeline,
  achievements,
} from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'about',
  'skills',
  'projects',
  'education',
  'achievements',
  'contact',
  'github',
  'clear',
];

function buildCommandOutput(cmd) {
  switch (cmd) {
    case 'help':
      return [
        'Available commands:',
        '  whoami        - Display developer identity',
        '  about         - Read summary bio & stats',
        '  skills        - List technical skills & focus areas',
        '  projects      - View featured engineering project',
        '  education     - Show academic timeline',
        '  achievements  - List competition awards',
        '  contact       - View contact & social details',
        '  github        - Show GitHub profile URL',
        '  clear         - Clear terminal output',
      ];
    case 'whoami':
      return [
        `${personalInfo.name} — ${personalInfo.role}`,
        `College  : ${personalInfo.college}`,
        `Degree   : ${personalInfo.degree} (${personalInfo.academicPeriod})`,
        `Location : ${personalInfo.location}`,
        `Tagline  : "${personalInfo.tagline}"`,
      ];
    case 'about':
      return [
        aboutContent.paragraphs[0],
        aboutContent.paragraphs[2],
        `Stats: 2 Competition Awards | ₹8,000 Prize Money | 95% HSC | 85% NPTEL | 3 Workshops`,
      ];
    case 'skills':
      return skillCategories.map(
        (cat) => `${cat.label}: ${cat.skills.map((s) => s.name).join(', ')}`
      );
    case 'projects':
      return projects.flatMap((p) => [
        `[Featured] ${p.title}`,
        `  Summary: ${p.shortDescription}`,
        `  Stack  : ${p.techStack.join(', ')}`,
      ]);
    case 'education':
      return educationTimeline.map(
        (ed) => `• ${ed.institution} — ${ed.degree} (${ed.period}) [${ed.status}]`
      );
    case 'achievements':
      return [
        'Total: 2 Competition Awards | ₹8,000 Combined Prize Money',
        ...achievements.map(
          (a) => `• ${a.rank} – ${a.category} @ ${a.event}, ${a.institution} (${a.prize})`
        ),
      ];
    case 'contact':
      return [
        `Location : ${personalInfo.location}`,
        `GitHub   : ${personalInfo.social.github}`,
        `Email    : ${personalInfo.social.email || 'Configure in src/data/portfolioData.js'}`,
        `LinkedIn : ${personalInfo.social.linkedin || 'Configure in src/data/portfolioData.js'}`,
        `LeetCode : ${personalInfo.social.leetcode || 'Configure in src/data/portfolioData.js'}`,
      ];
    case 'github':
      return [
        `GitHub Profile: ${personalInfo.social.github}`,
        'Tip: Click the link in the Hero or Contact section to open in a new tab.',
      ];
    default:
      return [
        `Command not found: "${cmd}". Type "help" to see available commands.`,
      ];
  }
}

export default function Terminal() {
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [lines, setLines] = useState([
    {
      type: 'system',
      text: 'Welcome to R. Saran Interactive Terminal (Simulated Frontend Shell).',
    },
    {
      type: 'system',
      text: 'Type "help" or click any command chip below to explore.',
    },
  ]);

  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim().toLowerCase();
    if (!trimmed) return;

    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (trimmed === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    const outputLines = buildCommandOutput(trimmed).map((text) => ({
      type: 'output',
      text,
    }));

    setLines((prev) => [
      ...prev,
      { type: 'command', text: trimmed },
      ...outputLines,
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <section id="terminal" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Interactive Terminal"
          title="Explore via Developer CLI"
          subtitle="A simulated Linux-style frontend terminal. Try typing commands or clicking a shortcut below."
        />

        {/* Quick Command Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {AVAILABLE_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-mono text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              $ {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          onClick={() => inputRef.current?.focus()}
          className="rounded-2xl overflow-hidden border border-slate-700/80 bg-[#070d1b] shadow-2xl shadow-cyan-500/10 cursor-text"
        >
          {/* Window Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0c1428] border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/90" />
              <span className="h-3 w-3 rounded-full bg-amber-400/90" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/90" />
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" />
              <span>saran@portfolio:~</span>
            </div>
            <div className="w-12" />
          </div>

          {/* Terminal Body */}
          <div
            ref={scrollRef}
            className="p-5 sm:p-6 h-80 overflow-y-auto font-mono text-xs sm:text-sm space-y-1.5 text-slate-200"
          >
            {lines.map((line, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className={
                  line.type === 'command'
                    ? 'text-cyan-300 pt-1'
                    : line.type === 'system'
                    ? 'text-indigo-300'
                    : 'text-slate-300 whitespace-pre-wrap'
                }
              >
                {line.type === 'command' ? (
                  <span>
                    <span className="text-emerald-400">saran@portfolio</span>
                    <span className="text-slate-500">:</span>
                    <span className="text-indigo-400">~</span>
                    <span className="text-slate-500">$ </span>
                    {line.text}
                  </span>
                ) : (
                  line.text
                )}
              </motion.div>
            ))}

            {/* Prompt Input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-2">
              <span className="shrink-0">
                <span className="text-emerald-400">saran@portfolio</span>
                <span className="text-slate-500">:</span>
                <span className="text-indigo-400">~</span>
                <span className="text-slate-500">$</span>
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type a command (e.g. help)..."
                aria-label="Simulated terminal command input"
                className="flex-1 bg-transparent text-cyan-200 placeholder:text-slate-600 focus:outline-none caret-cyan-400"
                autoComplete="off"
                spellCheck="false"
              />
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
