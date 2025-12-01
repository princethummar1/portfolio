import { useState, useEffect } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "@/assets/css/tomorrow.css";
import Meteors from "@/components/ui/meteors";
import PortfolioPage from "@/pages/About/About";
import SparklesText from "@/components/ui/sparkles-text";
import { FlipWords } from "@/components/ui/flip-words";

// Grid Background Component
const GridBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,transparent_0%,black)]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
          className="absolute inset-0"
        >
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <rect
              width="40"
              height="40"
              fill="none"
              stroke="white"
              strokeWidth="0.5"
              className="opacity-40 animate-gridPulse"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </div>
  );
};

export default function Hero() {
  const [showResume, setShowResume] = useState(false);

  // Make sure this file exists in your public folder
  const resumeUrl = "/Prince_Thummar_Resume.pdf";

  const words = [
    "Full-Stack Developer",
    "AI/ML Enthusiast",
    "3rd Year CSE Student",
    "Problem Solver",
  ];

  const [code] = useState(`
const profile = {
    name: 'Prince Thummar',
    title: 'Full-Stack Developer | AI/ML Enthusiast',
    skills: [
        'React', 'Node.js', 'Python', 'JavaScript',
        'MongoDB', 'MySQL', 'Django', 'Express.js',
        'Scikit-learn', 'Pandas', 'Git', 'RESTful APIs'
    ],
    education: 'B.E. Computer Science (2023-2027)',
    location: 'Ahmedabad, India',
    contact: {
        phone: '+91 7016414810',
        email: 'princethummar199@gmail.com',
        linkedin: 'linkedin.com/in/princethummar',
        github: 'github.com/princethummar1'
    },
    hardWorker: true,
    quickLearner: true,
    problemSolver: true,
    yearsOfExperience: 2,
    hireable: function() {
        return (
            this.hardWorker &&
            this.problemSolver &&
            this.skills.length >= 5 &&
            this.yearsOfExperience >= 1
        );
    }
};
  `);

  useEffect(() => {
    Prism.highlightAll();

    const style = document.createElement("style");
    style.textContent = `
      @keyframes gridPulse {
        0%, 100% { opacity: 0.1; }
        50% { opacity: 0.3; }
      }
      
      @keyframes dotPulse {
        0%, 100% { opacity: 0.2; transform: scale(0.8); }
        50% { opacity: 0.5; transform: scale(1.2); }
      }
      
      @media screen and (width: 1366px) and (height: 768px), 
             screen and (width: 1367px) and (height: 768px),
             screen and (width: 1368px) and (height: 769px) {
        .hero {
          padding-top: 12rem !important;
        }
        .hero .container {
          padding-top: 10rem !important;
          margin-top: 5rem !important;
        }
        .hero-section-padding {
          padding-top: 12rem !important;
        }
      }
    `;
    document.head.appendChild(style);

    const checkResolution = () => {
      const isTargetResolution =
        window.innerWidth >= 1360 &&
        window.innerWidth <= 1370 &&
        window.innerHeight >= 760 &&
        window.innerHeight <= 775;

      if (isTargetResolution) {
        document.documentElement.style.setProperty(
          "--hero-padding-top",
          "12rem"
        );
      } else {
        document.documentElement.style.setProperty("--hero-padding-top", "0");
      }
    };

    checkResolution();
    window.addEventListener("resize", checkResolution);

    return () => {
      document.head.removeChild(style);
      window.removeEventListener("resize", checkResolution);
    };
  }, [code]);

  return (
    <>
      <main className="bg-[#020617] text-white min-h-screen relative">
        <section
          className="relative flex items-center justify-center min-h-screen px-4 py-10 hero sm:px-6 lg:px-8 md:py-16 lg:py-0 hero-section-padding"
          style={{ paddingTop: "var(--hero-padding-top, 0)" }}
        >
          <div className="absolute inset-0"></div>

          <GridBackground />

          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <Meteors number={10} />
          </div>

          <div
            className="container relative z-10 flex flex-col items-center justify-between py-8 mx-auto lg:flex-row md:py-10 lg:py-12 md:pt-28 xl:pt-28"
            style={{
              paddingTop:
                window.innerWidth >= 1360 &&
                window.innerWidth <= 1370 &&
                window.innerHeight >= 760 &&
                window.innerHeight <= 775
                  ? "12rem"
                  : "",
            }}
          >
            {/* Left column - Text content */}
            <div className="relative w-full mb-12 lg:w-1/2 lg:mb-0 animate__animated animate__fadeInLeft">
              <div className="absolute hidden w-48 h-48 rounded-full lg:-top-20 lg:-left-20 lg:block lg:w-64 lg:h-64 bg-blue-500/10 blur-3xl"></div>
              <div className="absolute hidden w-48 h-48 rounded-full lg:block lg:top-40 lg:-right-20 lg:w-64 lg:h-64 bg-teal-500/10 blur-3xl"></div>

              <div className="inline-flex items-center gap-2 px-3 py-2 mb-6 border rounded-full sm:px-4 bg-gray-800/50 backdrop-blur-sm border-gray-700/50 sm:mb-8 animate__animated animate__fadeInDown animate__delay-1s">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-gray-300 sm:text-sm">
                  Welcome to my portfolio
                </span>
              </div>

              <div className="relative mb-6 sm:mb-8">
                <h1 className="text-3xl font-bold leading-tight sm:text-5xl lg:text-7xl">
                  <SparklesText text="Hello" />
                  <span className="relative inline-block">
                    I&apos;m
                    <span className="typing-effect gradient-text">
                      {" "}
                      Prince Thummar
                    </span>
                  </span>
                </h1>
                <div className="absolute w-24 h-24 -translate-y-1/2 rounded-full -z-10 top-1/2 left-1/4 sm:w-32 sm:h-32 bg-blue-500/20 blur-2xl animate-pulse"></div>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 border sm:gap-3 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-500/10 to-teal-500/10 border-blue-500/20 sm:mb-8 backdrop-blur-sm animate__animated animate__fadeInUp animate__delay-1s">
                <span>
                  <FlipWords
                    className={"text-lg sm:text-xl text-blue-400 font-medium"}
                    words={words}
                  />
                </span>
              </div>

              <div className="relative max-w-xl mb-8 sm:mb-12">
                <p className="text-base leading-relaxed sm:text-xl text-gray-300/90">
                  Motivated engineering student passionate about web development
                  and AI/ML. I turn real-world problems into working solutions
                  through product thinking and collaborative development.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 animate__animated animate__fadeInUp animate__delay-2s">
                {/* View Projects Button */}
                <a
                  href="/projects"
                  className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-teal-400 p-0.5 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_2rem_-0.5rem_#60A5FA]"
                >
                  <span className="block w-full px-6 sm:px-8 py-3 sm:py-4 rounded-[11px] bg-gray-900 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-teal-400">
                    <span className="relative flex items-center justify-center gap-2 font-medium text-white">
                      <span>View Projects</span>
                      {/* Arrow Right SVG */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-all duration-300 transform group-hover:translate-x-1"
                      >
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </span>
                  </span>
                </a>

                {/* Contact Button triggers Modal */}
                <button
                  onClick={() => setShowResume(true)}
                  className="group relative inline-flex items-center justify-center gap-3 p-0.5 rounded-xl bg-gradient-to-r from-gray-800 to-gray-700 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_2rem_-0.5rem_#60A5FA]"
                >
                  <span className="block w-full px-6 sm:px-8 py-3 sm:py-4 rounded-[11px] bg-gray-900 border border-gray-700/50 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-gray-800 group-hover:to-gray-700">
                    <span className="relative flex items-center justify-center gap-2 font-medium text-gray-300 group-hover:text-white">
                      <span>Get Resume</span>
                      {/* PDF File SVG */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-all duration-300 transform group-hover:rotate-12"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <polyline points="10 9 9 9 8 9"></polyline>
                      </svg>
                    </span>
                  </span>
                </button>
              </div>

              {/* Floating badges */}
              <div className="hidden lg:block absolute left-[5.5rem] top-[2.3rem] animate-float-slow">
                <div className="flex items-center gap-2 px-4 py-2 text-purple-400 border rounded-lg bg-purple-500/10 backdrop-blur-sm border-purple-500/20">
                  Web Development
                </div>
              </div>
              <div className="absolute hidden lg:block right-10 top-20 animate-float">
                <div className="flex items-center gap-2 px-4 py-2 text-blue-400 border rounded-lg bg-blue-500/10 backdrop-blur-sm border-blue-500/20">
                  AI/ML
                </div>
              </div>
              <div className="hidden lg:block absolute top-[17rem] left-[70%] transform -translate-x-1/2 animate-float">
                <div className="flex items-center gap-2 px-4 py-2 border rounded-lg bg-amber-500/10 backdrop-blur-sm border-amber-500/20 text-amber-400">
                  Innovation
                </div>
              </div>
            </div>

            {/* Right column - Code window */}
            <div className="w-full lg:w-1/2 animate__animated animate__fadeInDown animate__delay-0.1s">
              <div className="gradient-border">
                <div className="code-window bg-[#091121]">
                  <div className="window-header">
                    <div className="bg-red-500 window-dot"></div>
                    <div className="bg-yellow-500 window-dot"></div>
                    <div className="bg-green-500 window-dot"></div>
                    <span className="flex items-center gap-2 ml-2 text-sm text-gray-400">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                      </svg>
                      profile.js
                    </span>
                  </div>
                  <pre className="language-javascript">
                    <code className="language-javascript">{code}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll indicator */}
        <div className="absolute flex flex-col items-center gap-2 transform -translate-x-1/2 bottom-8 left-1/2 animate-bounce">
          <span className="flex items-center gap-2 text-sm text-gray-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-blue-400"
            >
              <rect x="5" y="2" width="14" height="20" rx="7"></rect>
              <line x1="12" y1="6" x2="12" y2="10"></line>
            </svg>
            About me
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-xl text-blue-400"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>

        {/* 3. FIXED RESUME POPUP MODAL */}
        {showResume && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate__animated animate__fadeIn">
            {/* Modal Container */}
            <div className="relative w-full max-w-5xl h-[85vh] bg-[#091121] rounded-2xl border border-gray-700 shadow-2xl overflow-hidden flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700 bg-[#020617]">
                <h3 className="text-xl font-bold tracking-wide text-white">
                  My Resume
                </h3>

                <div className="flex items-center gap-4">
                  {/* Download Button with SVG */}
                  <a
                    href={resumeUrl}
                    download="Prince_Thummar_Resume.pdf"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-all bg-blue-600 rounded-lg hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/30"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    Download
                  </a>

                  {/* Close Button with SVG */}
                  <button
                    onClick={() => setShowResume(false)}
                    className="p-2 text-gray-400 transition-all rounded-full hover:bg-red-500/10 hover:text-red-500 active:scale-95"
                    title="Close"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
              </div>

              {/* PDF Viewer */}
              <div className="flex-1 w-full h-full bg-gray-900">
                <iframe
                  src={`${resumeUrl}#toolbar=0`}
                  title="Resume"
                  className="w-full h-full border-none"
                />
              </div>
            </div>
          </div>
        )}

        <PortfolioPage />
      </main>
    </>
  );
}
