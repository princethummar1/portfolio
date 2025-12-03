import {
  useTransform,
  motion,
  useScroll,
  AnimatePresence,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Github, ExternalLink, X, Info, FolderGit2 } from "lucide-react";

const projects = [
  {
    title: "AgriSense AI",
    description:
      "AI-powered crop monitoring system helping farmers analyze soil health. Predicts nutrient deficiencies with 98% accuracy using Flask, Pandas, and Scikit-learn.",
    src: "/agrisense.png",
    color: "#4ade80", // Green for Agriculture
    githubLink: "https://github.com/princethummar1/AgriSense",
    liveLink: "#", // No live link -> Triggers humor
    tech: ["Python", "Flask", "ML", "React"],
  },
  {
    title: "Wanderlust",
    description:
      "Travel accommodation platform built with Express, MongoDB, and EJS. Features user authentication, image uploads, and CRUD listings with a clean UI.",
    src: "/wanderlust.png",
    color: "#60a5fa",
    githubLink: "https://github.com/princethummar1/wonderLust_mern",
    liveLink: "https://travelnest-b7qn.onrender.com",
    tech: ["Express", "MongoDB", "EJS", "Cloudinary"],
  },
  {
    title: "Meme Generator Omega",
    description:
      "A chaotic meme-crafting machine where you add text, hit generate, and instantly question your own sense of humor. Built to turn boredom into masterpieces… or disasters.",
    src: "meme.png",
    color: "#f59e0b", // Fun/creative vibe
    githubLink: "https://github.com/princethummar1/Meme-Generator-Omega",
    liveLink: "https://meme-genrator-omega.vercel.app/",
    tech: ["React", "API", "Tailwind"],
  },
  // --- THE ARCHIVE CARD (Humorous) ---
  {
    title: "The Project Archives",
    description:
      " A collection of raw experiments, small prototypes, and ideas that are still a work in progress. It’s not perfect, but it’s where the real learning happens.",
    src: "/fcard.png",
    color: "#ec4899",
    githubLink: "https://github.com/princethummar1?tab=repositories",
    liveLink: "#",
    tech: ["Prototypes", "Experiments", "Learning"],
    isHumorous: true,
  },
];

export default function Projects() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  // State for the humorous toast
  const [toast, setToast] = useState(null);
  const windowSize = useWindowSize();
  
  const showToast = (message) => {
    setToast(message);
    // Auto hide after 4 seconds
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @media screen and (width: 1366px) and (height: 768px),
             screen and (width: 1367px) and (height: 768px),
             screen and (width: 1368px) and (height: 769px) {
        .project-card {
          scale: 0.85;
          margin-top: -5vh;
        }
        .project-container {
          height: 90vh;
        }
      }
      .humor-toast {
        /* Desktop: bottom-center */
        bottom: 2.5rem;
        left: 50%;
        transform: translateX(-50%);
      }
      @media screen and (max-width: 640px) {
        .humor-toast {
          /* Mobile: modal-like center */
          top: 50%;
          left: 50%;
          bottom: auto;
          transform: translate(-50%, -50%);
          width: 90%;
          padding: 1rem;
        }
        .humor-toast h4 {
          font-size: 1rem;
        }
        .humor-toast p {
          font-size: 0.875rem;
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
        document.documentElement.style.setProperty("--project-scale", "0.85");
        document.documentElement.style.setProperty("--project-margin", "-5vh");
      } else {
        document.documentElement.style.setProperty("--project-scale", "1");
        document.documentElement.style.setProperty("--project-margin", "0");
      }
    };

    checkResolution();
    window.addEventListener("resize", checkResolution);

    return () => {
      document.head.removeChild(style);
      window.removeEventListener("resize", checkResolution);
    };
  }, []);

  return (
    <main className="bg-[#04081A] relative" ref={container}>
      <section className="text-white w-full bg-[#04081A] pt-20 pb-10">
        <div className="max-w-6xl px-6 mx-auto mb-6 text-center">
          <h2 className="mb-6 text-4xl font-bold text-transparent md:text-5xl bg-gradient-to-r from-teal-400 to-purple-500 bg-clip-text">
            Featured Projects
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-400">
            A selection of my work ranging from AI/ML models to full-stack web
            applications.
          </p>
        </div>

        {projects.map((project, i) => {
          const targetScale = 1 - (projects.length - 1 - i) * 0.05;
          return (
            <Card
              key={`p_${i}`}
              i={i}
              {...project}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
              showToast={showToast}
            />
          );
        })}
      </section>

      {/* Humorous Toast Notification */}
      {/* Humorous Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed z-50 flex items-start gap-4 p-5 rounded-2xl bg-[#1e1e1e] border border-gray-700 shadow-2xl max-w-sm"
            style={
              windowSize.width <= 640
                ? {
                    top: "50%",
                    left: "50%",
                    bottom: "auto",
                    transform: "translate(-50%, -50%)",
                    width: "90%",
                    maxWidth: "400px",
                  }
                : {
                    left: "50%",
                    bottom: "2.5rem",
                    transform: "translateX(-50%)",
                  }
            }
          >
            <div className="p-2 mt-1 text-yellow-500 rounded-full bg-gradient-to-br from-yellow-400/20 to-orange-500/20">
              <Info className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4
                className={`mb-1 font-bold text-white ${
                  windowSize.width <= 640 ? "text-center" : "text-left"
                }`}
              >
                Notice to Recruiter
              </h4>
              <p
                className={`text-sm leading-relaxed text-gray-300 whitespace-pre-line ${
                  windowSize.width <= 640 ? "text-center" : "text-left"
                }`}
              >
                {toast}
              </p>
            </div>
            <button
              onClick={() => setToast(null)}
              className="text-gray-500 transition-colors hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function Card({
  i,
  title,
  description,
  src,
  color,
  progress,
  range,
  targetScale,
  githubLink,
  liveLink,
  tech,
  showToast,
  isHumorous,
}) {
  const container = useRef(null);
  const scale = useTransform(progress, range, [1, targetScale]);

  const handleLiveClick = (e) => {
    if (!liveLink || liveLink === "#") {
      e.preventDefault();
      const jokes = [
        "🚧 404: Deployment Budget Not Found!\nI spent it all on coffee ☕. But trust me, it works on my localhost!",
        "✨ It works on my machine!\n(Source: Trust me bro)",
        "💤 The server is currently taking a nap.\nPlease come back after it wakes up.",
        "🛑 Hold up!\nThis project is so secret, even the internet isn't allowed to see it yet.",
        "🦖 The demo was eaten by a dinosaur.\nWe are currently negotiating its release.",
      ];
      const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
      showToast(randomJoke);
    }
  };

  return (
    <div
      ref={container}
      className="sticky top-0 flex items-center justify-center h-screen project-container"
    >
      <motion.div
        style={{
          scale,
          top: `calc(5vh + ${i * 60}px)`,
          transform: `scale(var(--project-scale, 1))`,
          marginTop: "var(--project-margin, 0)",
        }}
        className="absolute h-auto w-[90%] md:w-[85%] lg:w-[75%] xl:w-[65%] origin-top project-card"
        whileHover={{
          y: -5,
          transition: { duration: 0.2 },
        }}
      >
        <div className="w-full flex flex-col md:flex-row bg-[#1e1e1e] border border-gray-800 rounded-3xl overflow-hidden shadow-2xl relative">
          {/* Image section */}
          <div className="w-full md:w-[55%] h-[250px] md:h-[400px] lg:h-[450px] relative overflow-hidden group">
            <motion.img
              src={src}
              alt={title}
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />

            <div
              className="absolute inset-0 transition-opacity duration-300 opacity-20 group-hover:opacity-40"
              style={{ backgroundColor: color, mixBlendMode: "overlay" }}
            />

            {/* BADGE */}
            <div className="absolute z-10 px-4 py-2 font-mono text-xs text-white border rounded-full shadow-lg top-4 left-4 md:top-6 md:left-6 bg-black/60 backdrop-blur-md md:text-sm border-white/10">
              0{i + 1}
            </div>
          </div>

          {/* Content section */}
          <div className="w-full md:w-[45%] p-6 md:p-8 lg:p-10 flex flex-col justify-between bg-[#0d1117]">
            <div>
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div
                  className="w-3 h-3 rounded-full shadow-[0_0_10px]"
                  style={{
                    backgroundColor: color,
                    boxShadow: `0 0 10px ${color}`,
                  }}
                />
                <div className="h-[1px] w-12 md:w-20 bg-gray-700" />
              </div>

              <h2 className="mb-4 text-2xl font-bold leading-tight text-white md:text-3xl">
                {title}
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-gray-400 md:text-base">
                {description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {tech &&
                  tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs font-medium text-gray-300 border rounded bg-white/5 border-white/10"
                    >
                      {t}
                    </span>
                  ))}
              </div>
            </div>

            <div className="pt-6 mt-8 border-t border-gray-800">
              <div className="flex items-center gap-6">
                {/* Logic for the Humorous Card Button */}
                {isHumorous ? (
                  <motion.a
                    href={githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full gap-2 px-4 py-2 text-white transition-all border rounded-lg group bg-white/10 hover:bg-white/20 border-white/10"
                    whileHover={{ scale: 1.02 }}
                  >
                    <FolderGit2 className="w-5 h-5" style={{ color }} />
                    <span className="text-sm font-medium">
                      Browse the Experiments
                    </span>
                  </motion.a>
                ) : (
                  <>
                    <motion.a
                      href={githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-400 transition-colors group hover:text-white"
                      whileHover={{ x: 3 }}
                    >
                      <Github className="w-5 h-5" style={{ color }} />
                      <span className="text-sm font-medium">Source Code</span>
                    </motion.a>

                    <motion.a
                      href={liveLink}
                      onClick={handleLiveClick}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-400 transition-colors cursor-pointer group hover:text-white"
                      whileHover={{ x: 3 }}
                    >
                      <ExternalLink className="w-5 h-5" style={{ color }} />
                      <span className="text-sm font-medium">Live Demo</span>
                    </motion.a>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

Card.propTypes = {
  i: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  src: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  progress: PropTypes.object.isRequired,
  range: PropTypes.array.isRequired,
  targetScale: PropTypes.number.isRequired,
  githubLink: PropTypes.string.isRequired,
  liveLink: PropTypes.string.isRequired,
  tech: PropTypes.array,
  showToast: PropTypes.func,
  isHumorous: PropTypes.bool,
};
