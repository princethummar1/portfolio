import React, { useState } from "react";
import EducationLoader from "@/components/ui/EducationLoader";
import {
  Star,
  Award,
  Calendar,
  BookOpen,
  GraduationCap,
  Trophy,
  FileText, // Swapped 'Certificate' for 'FileText' to fix import error
  BadgeCheck,
  ExternalLink,
} from "lucide-react";
import { motion } from "framer-motion";

const EducationSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const educationData = [
    {
      degree: "B.E. in Computer Science",
      school: "LJ Institute of Engineering & Technology",
      mascot: "🎓",
      year: "2023 — 2027",
      achievements: ["CGPA: 9.12 (Sem 4)", "Dean's List"],
      skills: ["Full Stack", "AI/ML", "Data Science", "Algorithms"],
      description:
        "Currently upgrading my neural network. I turn coffee into code and assignments into miracles. Specialized in avoiding infinite loops and surviving semester exams with a smile.",
    },
    {
      degree: "Higher Secondary (HSC)",
      school: "Gujarat Board (GSEB)",
      mascot: "🧪",
      year: "2021 — 2023",
      achievements: ["Percentile: 66.67", "Stream: Science (A)", "Grade: C1"],
      skills: ["Physics", "Mathematics", "Chemistry", "Computer"],
      description:
        "Majored in 'Molecules & Matrices'. The era where I realized Physics is basically magic with numbers. Successfully compiled high-school.exe with zero runtime errors.",
    },
    {
      degree: "Secondary School (SSC)",
      school: "Gujarat Board (GSEB)",
      mascot: "🎒",
      year: "2020 — 2021",
      achievements: ["Percentile: 88.16", "Maths: 92/100 (A1)", "Grade: B1"],
      skills: ["Mathematics", "Science", "Logic Building"],
      description:
        "The golden age. Scored a 92 in Maths and felt like the next Einstein. Built the strong logical foundation that now helps me debug code at 3 AM.",
    },
  ];

  const certifications = [
    {
      title: "Exploratory Data Analysis for Machine Learning",
      issuer: "IBM",
      date: "Nov 2024",
      link: "https://coursera.org/share/ff05a08c51d4df80386170744d6479c6",
      color: "border-purple-500/30 bg-purple-500/5 text-purple-300",
      iconColor: "text-purple-400",
    },
    {
      title: "Introduction to HTML, CSS, JS",
      issuer: "IBM",
      date: "Dec 2024",
      link: "https://coursera.org/share/bd83105098126b5a4095dd778b05f344",
      color: "border-blue-500/30 bg-blue-500/5 text-blue-300",
      iconColor: "text-blue-400",
    },
    {
      title: "Inheritance and Data Structures in Java",
      issuer: "University of Pennsylvania",
      date: "May 2024",
      link: "https://coursera.org/share/3d86111a25d9cbb268684bddfd67193c",
      color: "border-blue-500/30 bg-blue-500/5 text-blue-300",
      iconColor: "text-blue-400",
    },
    {
      title: "Introduction to Java",
      issuer: "LearnQuest",
      date: "May 2023",
      link: "https://coursera.org/share/e137b0a2ece70f8cdb6d3d5aef277a79",
      color: "border-purple-500/30 bg-purple-500/5 text-purple-300",
      iconColor: "text-purple-400",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section className="min-h-screen relative overflow-hidden py-40 bg-[#04081A]">
      {/* Grid Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[length:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04081A] via-transparent to-[#04081A]" />
        <div className="absolute inset-0 border border-white/[0.05] grid grid-cols-2 md:grid-cols-4" />
      </div>

      <div className="relative z-10 max-w-6xl px-4 mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 text-4xl font-bold text-transparent md:text-5xl bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text">
            Educational Journey
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            From "Hello World" to "Complex Algorithms" — a timeline of my
            academic upgrades.
          </p>
        </motion.div>

        {/* Education Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-8 mb-24 md:grid-cols-2 lg:grid-cols-3"
        >
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`relative border rounded-xl p-8 transition-all duration-300 bg-gray-900/50 backdrop-blur-sm flex flex-col h-full ${
                hoveredIndex === index
                  ? "border-teal-500 scale-[1.02] shadow-lg shadow-teal-500/10"
                  : "border-blue-400/20"
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex-1 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{edu.mascot}</span>
                    <h3 className="text-xl font-bold leading-tight text-white">
                      {edu.degree}
                    </h3>
                  </div>
                  <p className="flex items-center gap-2 text-base text-gray-300">
                    <BookOpen className="flex-shrink-0 w-4 h-4 text-teal-500" />
                    <span className="truncate">{edu.school}</span>
                  </p>
                  <p className="flex items-center gap-2 text-sm text-gray-400">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.year}
                  </p>
                </div>

                <p className="pl-3 text-sm italic leading-relaxed text-gray-300 border-l-2 border-teal-500">
                  {edu.description}
                </p>

                <div className="space-y-3">
                  <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Trophy className="w-4 h-4 text-yellow-500" />
                    Key Achievements
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.achievements.map((achievement, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-teal-300 rounded-full bg-teal-500/10 border border-teal-500/20"
                      >
                        <Award className="w-3 h-3" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-gray-800">
                <div className="flex flex-wrap gap-2">
                  {edu.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-[10px] uppercase tracking-wider font-semibold text-blue-300 rounded bg-blue-500/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* New Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gray-700" />
            <h3 className="flex items-center gap-2 text-2xl font-bold text-white">
              <BadgeCheck className="w-6 h-6 text-teal-400" />
              Certifications & Badges
            </h3>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gray-700" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {certifications.map((cert, index) => (
              <motion.a
                key={index}
                href={cert.link}
                target="_blank"
                whileHover={{ scale: 1.02 }}
                className={`flex items-start gap-4 p-5 rounded-xl border ${cert.color} backdrop-blur-sm transition-all hover:shadow-lg hover:brightness-110 cursor-pointer group`}
              >
                <div
                  className={`p-3 rounded-lg bg-[#04081A] border border-gray-700 ${cert.iconColor}`}
                >
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-lg font-semibold text-white truncate transition-colors group-hover:text-teal-300">
                    {cert.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1 text-sm opacity-80">
                    <span className="font-medium text-gray-200">
                      {cert.issuer}
                    </span>
                    <span className="w-1 h-1 bg-current rounded-full" />
                    <span>{cert.date}</span>
                  </div>
                </div>
                <ExternalLink className="self-start w-4 h-4 mt-1 transition-opacity opacity-0 group-hover:opacity-100" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
