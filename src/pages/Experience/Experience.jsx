import React, { useState } from "react";
import { 
  Code2, 
  Coffee, 
  Terminal, 
  GraduationCap, 
  Search, 
  Bug, 
  Play, 
  ChevronRight,
  Minimize2,
  Maximize2,
  X,
  AlertCircle,
  CheckCircle2,
  GitBranch
} from "lucide-react";

/**
 * Resume-style Experience Card — Ultimate IDE Edition
 * Features: Run Code simulation, Syntax Highlighting, Minimap
 */
const ExperienceCard = ({ title, company, period, description, skills = [], icon: Icon, index, outputLog }) => {
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const handleCopy = async () => {
    try {
      const text = `${title} — ${company} (${period})\n${description}\nSkills: ${skills.join(", ")}`;
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  const handleRun = () => {
    if (isRunning) return;
    setShowOutput(true);
    setIsRunning(true);
    // Simulate compilation time
    setTimeout(() => {
      setIsRunning(false);
    }, 1200);
  };

  const borderColors = [
    "border-pink-500/50",
    "border-cyan-500/50",
    "border-yellow-500/50",
    "border-purple-500/50"
  ];
  const accentColor = borderColors[index % borderColors.length];

  return (
    <article 
      className="relative w-full mb-10 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Glow */}
      <div className={`absolute -inset-0.5 rounded-xl opacity-20 blur-lg transition-all duration-500 group-hover:opacity-50 group-hover:blur-xl ${accentColor.replace('border', 'bg')}`} />

      {/* Main IDE Container */}
      <div className="relative overflow-hidden rounded-xl border border-gray-800 bg-[#1e1e1e] shadow-2xl transition-transform duration-300 hover:-translate-y-1">
        
        {/* Title Bar / Toolbar */}
        <div className="flex items-center justify-between border-b border-gray-800 bg-[#252526] px-4 gap-1 py-3">
          <div className="flex items-center gap-4">
            {/* Window Controls */}
            <div className="flex gap-1.5">
              <div className="h-3 w-3 rounded-full bg-[#ff5f56] hover:bg-[#ff5f56]/80 cursor-pointer" />
              <div className="h-3 w-3 rounded-full bg-[#ffbd2e] hover:bg-[#ffbd2e]/80 cursor-pointer" />
              <div className="h-3 w-3 rounded-full bg-[#27c93f] hover:bg-[#27c93f]/80 cursor-pointer" />
            </div>
            
            {/* File Tab */}
            <div className="flex items-center gap-2 rounded-t-md bg-[#1e1e1e] px-3 py-1 text-xs text-gray-300 ring-1 ring-inset ring-gray-800">
              <Icon className="h-3.5 w-3.5 text-blue-400" />
              <span className="font-mono">experience_{index + 1}.tsx</span>
              <X className="w-3 h-3 ml-1 text-gray-500 cursor-pointer hover:text-white" />
            </div>
          </div>

          {/* Run Actions */}
          <div className="flex items-center gap-3">
             <button 
               onClick={handleRun}
               disabled={isRunning}
               className={`flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium transition-all ${
                 isRunning 
                   ? 'bg-yellow-500/10 text-yellow-400 cursor-wait' 
                   : 'bg-green-500/10 text-green-400 hover:bg-green-500/20'
               }`}
             >
               <Play className={`h-3 w-3 ${isRunning ? 'animate-pulse' : 'fill-current'}`} />
               {isRunning ? 'Compiling...' : 'Run Build'}
             </button>
             <div className="w-px h-4 bg-gray-700" />
             <div className="flex gap-2 text-gray-500">
                <Minimize2 className="w-4 h-4 cursor-pointer hover:text-gray-300" />
                <Maximize2 className="w-4 h-4 cursor-pointer hover:text-gray-300" />
             </div>
          </div>
        </div>

        {/* Editor Body */}
        <div className="relative flex bg-[#1e1e1e]">
          
          {/* Line Numbers */}
          <div className="flex-col items-end hidden w-12 gap-1 py-6 pr-4 font-mono text-xs text-gray-600 border-r border-gray-800 select-none md:flex">
            {[...Array(8)].map((_, i) => (
              <span key={i} className="leading-6 opacity-50">{i + 1}</span>
            ))}
          </div>

          {/* Code Area */}
          <div className="flex-1 p-6 overflow-x-auto font-mono text-sm leading-6">
            
            {/* Class Definition */}
            <div className="flex flex-wrap items-center gap-2 text-gray-100">
              <span className="text-[#c586c0]">export const</span>
              <span className="text-[#dcdcaa]">{title.replace(/\s+/g, '')}</span>
              <span className="text-gray-400">=</span>
              <span className="text-[#569cd6]">()</span>
              <span className="text-[#c586c0]">{` => `}</span>
              <span className="text-[#ffd700]">{`{`}</span>
            </div>

            {/* Content Indented */}
            <div className="pl-6 mt-1 ml-1 border-l border-gray-800/50">
              <div className="flex items-center gap-2">
                 <span className="text-[#569cd6]">const</span>
                 <span className="text-[#9cdcfe]">employer</span>
                 <span className="text-gray-400">=</span>
                 <span className="text-[#ce9178]">"{company}"</span>
                 <span className="text-gray-400">;</span>
              </div>
              
              <div className="flex items-center gap-2">
                 <span className="text-[#569cd6]">let</span>
                 <span className="text-[#9cdcfe]">duration</span>
                 <span className="text-gray-400">=</span>
                 <span className="text-[#b5cea8]">"{period}"</span>
                 <span className="text-gray-400">;</span>
              </div>

              {/* JSDoc Description */}
              <div className="relative mt-4 group/comment">
                <span className="text-[#6a9955]">/**</span>
                <br />
                <span className="text-[#6a9955] pl-3 block border-l-2 border-[#6a9955]/30">
                  * {description}
                </span>
                <span className="text-[#6a9955]">&nbsp;*/</span>
              </div>

              {/* Skills Array */}
              <div className="mt-4">
                <span className="text-[#9cdcfe]">skills</span>
                <span className="text-gray-400">.</span>
                <span className="text-[#dcdcaa]">map</span>
                <span className="text-[#ffd700]">(</span>
                <span className="text-[#9cdcfe]">tech</span>
                <span className="text-[#c586c0]">{` => `}</span>
                <div className="flex flex-wrap gap-2 pl-4 mt-2">
                  {skills.map((s, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 rounded bg-[#2d2d2d] px-1.5 py-0.5 text-xs text-[#ce9178] border border-gray-700/50"
                    >
                      '{s}'{i !== skills.length - 1 && <span className="text-gray-500">,</span>}
                    </span>
                  ))}
                </div>
                <span className="text-[#ffd700]">)</span>
                <span className="text-gray-400">;</span>
              </div>
              
              {/* Return statement */}
              <div className="mt-4">
                 <span className="text-[#c586c0]">return</span>
                 <span className="text-[#ce9178]">&nbsp;"Hire Me!";</span>
              </div>
            </div>

            {/* Closing Brace */}
            <div className="text-[#ffd700] mt-1">{`}`}</div>

          </div>

          {/* Fake Minimap */}
          <div className="hidden w-16 flex-col gap-1 border-l border-gray-800 bg-[#1e1e1e] py-4 opacity-50 md:flex">
             <div className="w-8 h-1 ml-2 bg-gray-600 rounded-full" />
             <div className="w-10 h-1 ml-2 bg-gray-600 rounded-full" />
             <div className="w-6 h-1 ml-2 bg-gray-600 rounded-full" />
             <div className="w-12 h-8 mt-2 ml-1 rounded bg-gray-700/20" />
             <div className="w-10 h-1 mt-2 ml-2 bg-gray-600 rounded-full" />
             <div className="w-8 h-1 ml-2 bg-gray-600 rounded-full" />
          </div>
        </div>

        {/* Terminal / Output Log (Animated) */}
        <div className={`border-t border-gray-800 bg-[#1e1e1e] transition-all duration-300 ${showOutput ? 'h-auto py-3' : 'h-0 overflow-hidden'}`}>
           <div className="px-4 font-mono text-xs">
              <div className="flex items-center gap-2 pb-1 mb-2 text-gray-400 border-b border-gray-800">
                 <span className="text-xs font-bold uppercase">Terminal</span>
                 <span className="text-[10px] bg-gray-800 px-1 rounded">Bash</span>
              </div>
              
              {isRunning ? (
                 <div className="space-y-1">
                    <div className="flex items-center gap-2 text-yellow-400">
                       <span className="animate-spin">⟳</span>
                       <span>Compiling {title}...</span>
                    </div>
                    <div className="pl-4 text-gray-500">Resolving dependencies...</div>
                 </div>
              ) : (
                 <div className="space-y-1 duration-300 animate-in slide-in-from-top-1 fade-in">
                    <div className="flex items-center gap-2 text-green-400">
                       <CheckCircle2 className="w-3 h-3" />
                       <span>Build Succeeded in 1.2s</span>
                    </div>
                    <div className="pl-5 text-gray-300">
                       <span className="text-blue-400">➜</span> <span className="text-purple-400">~</span> {outputLog}
                    </div>
                 </div>
              )}
           </div>
        </div>

        {/* Status Bar */}
        <div className="flex items-center gap-4 border-t border-gray-800 bg-[#007acc] px-3 py-1 text-[10px] text-white z-10 relative">
           <div className="flex items-center gap-1 px-1 transition-colors rounded cursor-pointer hover:bg-white/20">
              <GitBranch className="h-2.5 w-2.5" />
              <span>main*</span>
           </div>
           <div className="flex items-center gap-1 px-1 transition-colors rounded cursor-pointer hover:bg-white/20">
              <AlertCircle className="h-2.5 w-2.5" />
              <span>0 Errors</span>
           </div>
           <div className="flex items-center gap-1 px-1 transition-colors rounded cursor-pointer hover:bg-white/20">
              <AlertCircle className="h-2.5 w-2.5" />
              <span>0 Warnings</span>
           </div>
           
           <span className="flex items-center gap-2 ml-auto">
             <span className="hidden sm:inline">Ln 12, Col 45</span>
             <span className="hidden sm:inline">UTF-8</span>
             <span className="flex items-center gap-1 px-1 transition-colors rounded cursor-pointer hover:bg-white/20">
               <Coffee className="h-2.5 w-2.5" />
               Prettier
             </span>
           </span>
        </div>

      </div>
      
      {/* Floating Copy Button outside */}
      <button
         onClick={handleCopy}
         className="absolute right-4 top-16 md:top-20 z-20 flex items-center gap-2 rounded-md bg-[#2d2d2d] px-3 py-1.5 font-mono text-xs text-gray-400 opacity-0 transition-all hover:bg-[#3d3d3d] hover:text-white group-hover:opacity-100 shadow-lg border border-gray-700"
      >
         {copied ? <CheckCircle2 className="h-3.5 w-3.5 text-green-500" /> : <ChevronRight className="h-3.5 w-3.5" />}
         <span>{copied ? "Copied" : "Copy Snippet"}</span>
      </button>

    </article>
  );
};

/**
 * ExperienceSection — Main Container
 */
const ExperienceSection = () => {
  const experiences = [
    {
      icon: Search,
      title: "ProfessionalCopyPasteEngineer",
      company: "The Internet",
      period: "2023 — Present",
      description:
        "Professional copy-paster. I have a PhD in Googling error messages. I don't always know how the code works, but when it does, I'm too afraid to touch it again.",
      skills: ["Ctrl+C", "Ctrl+V", "Prompt Engineering", "Panic"],
      outputLog: "Successfully copied 14 lines of code from 2018. Warning: Deprecated dependencies detected."
    },
    {
      icon: Bug,
      title: "Lead Syntax Error Analyst",
      company: "My Localhost",
      period: "2023 — Present",
      description:
        "Successfully identified 4,000+ syntax errors in my own code. Specialized in missing semicolons and forgetting to export components.",
      skills: ["Console.log('here')", "Debugging", "Patience"],
      outputLog: "Error: undefined is not a function. Just kidding, it works now (I hope)."
    },
    {
      icon: GraduationCap,
      title: "Full Stack Student",
      company: "LJ Institute of Engineering",
      period: "2023 — 2027",
      description:
        "Currently downloading knowledge into my brain. Managing to balance assignments, exams, and the existential dread of LeetCode.",
      skills: ["Java", "Python", "Surviving Exams", "Caffeine"],
      outputLog: "Grade loaded successfully: A+. Sleep hours remaining: 0."
    },
    {
      icon: Terminal,
      title: "Aspiring Developer",
      company: "Your Awesome Company?",
      period: "Future",
      description:
        "I have no 'corporate' habits yet, which means I'm a blank canvas ready to be painted with your best practices! I actually read the documentation.",
      skills: ["React", "Django", "Learning Fast", "High Energy"],
      outputLog: "Ready to deploy! Waiting for offer letter..."
    },
  ];

  return (
    <section className="relative min-h-screen bg-[#0d1117] py-24 overflow-hidden font-sans selection:bg-blue-500/30 selection:text-blue-200">
      
      {/* Enhanced Background with Grid and Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[100px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-purple-500/10 blur-[100px]" />

      <div className="container relative z-10 px-6 mx-auto">
        
        <header className="mb-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gray-700 bg-gray-800/50 px-4 py-1.5 text-xs font-medium text-blue-300 backdrop-blur-sm mb-6 hover:bg-gray-800 transition-colors cursor-code">
             <GitBranch className="w-3.5 h-3.5" />
             git checkout -b feature/hire-prince
          </div>
          
          <h2 className="mb-6 text-4xl font-black tracking-tight text-white md:text-6xl lg:text-7xl">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 animate-gradient-x">
              Work Experience
            </span>
          </h2>
          
          <div className="mx-auto max-w-2xl text-lg text-gray-400 font-mono bg-[#1e1e1e]/50 p-4 rounded-lg border border-gray-800/50 backdrop-blur-sm">
            <span className="text-blue-400">const</span> <span className="text-yellow-200">currentStatus</span> <span className="text-gray-400">=</span> <span className="text-green-400">"Loading success..."</span>;
            <br/>
            <span className="block mt-2 text-sm text-gray-500">// Waiting for the first pull request to my career repository.</span>
          </div>
        </header>

        <div className="flex flex-col max-w-4xl gap-8 mx-auto">
          {experiences.map((exp, idx) => (
            <ExperienceCard key={idx} {...exp} index={idx} />
          ))}
        </div>

        <footer className="mt-24 text-center">
          <div className="relative inline-block cursor-pointer group">
            <div className="absolute transition duration-500 rounded-lg -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 opacity-20 blur group-hover:opacity-50" />
            <div className="relative rounded-lg border border-gray-800 bg-[#0d1117] p-8">
               <p className="font-mono text-sm text-gray-400">
                 <span className="text-pink-400">try</span> &#123;
                 <br />
                 &nbsp;&nbsp;<span className="text-blue-400">await</span> <span className="text-yellow-200">hire(</span><span className="text-green-400">"Prince"</span><span className="text-yellow-200">)</span>;
                 <br />
                 &#125; <span className="text-pink-400">catch</span> (<span className="text-red-400">error</span>) &#123;
                 <br />
                 &nbsp;&nbsp;<span className="text-blue-400">console</span>.<span className="text-yellow-200">error</span>(<span className="text-green-400">"Impossible state reached"</span>);
                 <br />
                 &#125;
               </p>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default ExperienceSection;