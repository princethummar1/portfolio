import React from "react";
import { 
  Code2, 
  Terminal, 
  Cpu, 
  Gamepad2, 
  Heart, 
  Target,
  Sparkles 
} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-[#04081A] text-white overflow-hidden relative">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 z-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container relative z-10 max-w-6xl px-6 mx-auto">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          
          {/* Left Column: Image/Visual Representation */}
          <div className="relative group">
            <div className="absolute transition duration-1000 opacity-25 -inset-1 bg-gradient-to-r from-teal-500 to-purple-600 rounded-2xl blur group-hover:opacity-50"></div>
            <div className="relative bg-[#0d1117] border border-gray-800 rounded-2xl p-2 aspect-[4/3] flex items-center justify-center overflow-hidden">
               {/* Abstract "Developer Mind" Visualization */}
               <div className="relative z-10 space-y-4 text-center">
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-blue-500 blur-xl opacity-20 animate-pulse"></div>
                    <Terminal className="relative z-10 w-24 h-24 mx-auto text-blue-400" />
                  </div>
                  <div className="flex justify-center gap-4 mt-4">
                     <span className="px-3 py-1 font-mono text-xs text-blue-300 border rounded-full bg-blue-500/10 border-blue-500/20">
                       Discipline
                     </span>
                     <span className="px-3 py-1 font-mono text-xs text-purple-300 border rounded-full bg-purple-500/10 border-purple-500/20">
                       Creativity
                     </span>
                  </div>
                  <div className="mt-4 font-mono text-sm text-gray-500">
                    &lt;Code is Art /&gt;
                  </div>
               </div>

               {/* Grid overlay */}
               <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:30px_30px]" />
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 text-sm font-medium text-teal-300 border rounded-full bg-teal-500/10 border-teal-500/20">
                <Sparkles className="w-4 h-4" />
                <span>The Person Behind the Code</span>
              </div>
              <h2 className="text-4xl font-bold leading-tight md:text-5xl">
                Developer, Student, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-purple-500">
                  & Lifelong Learner
                </span>
              </h2>
            </div>

            <div className="space-y-6 text-lg leading-relaxed text-gray-300">
              <p>
                Hi, I'm <span className="font-semibold text-white">Prince Thummar</span>. 
                I’m an engineering student with strong skills in <span className="text-teal-300">MERN, Django, and Python</span>. 
                Currently, I’m diving deep into the world of <span className="text-purple-300">AI/ML and Large Language Models</span>.
              </p>
              
              <p>
                I am disciplined, growth-oriented, and highly value peace, creativity, and self-improvement. 
                I thrive on structured routines and clear, step-by-step learning paths. I prefer practical guidance 
                and honest, supportive environments where I can build meaningful solutions with clarity.
              </p>

              <blockquote className="py-2 pl-6 my-6 border-l-4 rounded-r-lg border-teal-500/50 bg-gray-900/30">
                <p className="text-base italic text-gray-400">
                  "My goal is simple: To secure a impactful web development role, 
                  master AI technologies, and contribute to innovative projects.
                  I care deeply about my work and believe in building things that matter."
                </p>
              </blockquote>
            </div>

            {/* Stats / Interests */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-800">
               <div className="flex items-center gap-3 group">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 group-hover:scale-110 transition-transform">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Goal Oriented</div>
                    <div className="text-xs text-gray-400">Consistent & Focused</div>
                  </div>
               </div>
               
               <div className="flex items-center gap-3 group">
                  <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 group-hover:scale-110 transition-transform">
                    <Gamepad2 className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Creator</div>
                    <div className="text-xs text-gray-400">Tech & Gaming</div>
                  </div>
               </div>

               <div className="flex items-center gap-3 group">
                  <div className="p-2.5 rounded-lg bg-pink-500/10 text-pink-400 group-hover:scale-110 transition-transform">
                    <Heart className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Values</div>
                    <div className="text-xs text-gray-400">Peace & Creativity</div>
                  </div>
               </div>

               <div className="flex items-center gap-3 group">
                  <div className="p-2.5 rounded-lg bg-green-500/10 text-green-400 group-hover:scale-110 transition-transform">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Tech Stack</div>
                    <div className="text-xs text-gray-400">MERN + AI/ML</div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}