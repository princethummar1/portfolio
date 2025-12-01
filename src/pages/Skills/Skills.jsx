import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import IconCloudDemo from "@/components/globe";
import { Code2, Database, Cpu, GitBranch } from "lucide-react";
import { FaReact, FaNodeJs, FaPython, FaGitAlt } from "react-icons/fa";
import {
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiBootstrap,
  SiExpress,
  SiDjango,
  SiMongodb,
  SiMysql,
  SiPandas,
  SiScikitlearn,
  SiAdobepremierepro,
  SiBlender,
  SiCanva,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb";
import { BsFileEarmarkCode } from "react-icons/bs";

const SkillCard = ({ icon: Icon, title, skills, color }) => (
  <Card className="group relative overflow-hidden bg-gray-900/80 border-gray-700 hover:scale-[1.02] transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(100,100,255,0.1)] to-transparent group-hover:via-[rgba(100,100,255,0.2)] animate-shimmer"></div>
    <CardContent className="relative z-10 p-6">
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`p-3 rounded-xl bg-gray-800/50 ${color} group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          {title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge
            key={index}
            variant="outline"
            className="relative flex items-center gap-2 px-3 py-2 text-gray-100 transition-all duration-300 border-gray-600 group/badge bg-gray-800/50 hover:bg-gray-700/80 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20"
          >
            <span className="transition-transform duration-300 transform group-hover/badge:scale-110">
              {skill.icon}
            </span>
            <span className="font-medium">{skill.name}</span>
          </Badge>
        ))}
      </div>
    </CardContent>
  </Card>
);

const SkillsSection = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Programming Languages",
      color: "text-blue-400",
      skills: [
        {
          name: "Java",
          icon: <BsFileEarmarkCode className="w-4 h-4 text-[#ED8B00]" />,
        },
        {
          name: "Python",
          icon: <FaPython className="w-4 h-4 text-[#3776AB]" />,
        },
        {
          name: "JavaScript",
          icon: <SiJavascript className="w-4 h-4 text-[#F7DF1E]" />,
        },
        { name: "SQL", icon: <Database className="w-4 h-4 text-[#336791]" /> },
        { name: "HTML5", icon: <SiHtml5 className="w-4 h-4 text-[#E34F26]" /> },
      ],
    },
    {
      icon: Code2,
      title: "Frontend Development",
      color: "text-green-400",
      skills: [
        {
          name: "React.js",
          icon: <FaReact className="w-4 h-4 text-[#61DAFB]" />,
        },
        {
          name: "Tailwind CSS",
          icon: <SiTailwindcss className="w-4 h-4 text-[#38B2AC]" />,
        },
        { name: "CSS3", icon: <SiCss3 className="w-4 h-4 text-[#1572B6]" /> },
        {
          name: "Bootstrap",
          icon: <SiBootstrap className="w-4 h-4 text-[#7952B3]" />,
        },
      ],
    },
    {
      icon: Database,
      title: "Backend Development & APIs",
      color: "text-purple-400",
      skills: [
        {
          name: "Node.js",
          icon: <FaNodeJs className="w-4 h-4 text-[#339933]" />,
        },
        {
          name: "Express.js",
          icon: <SiExpress className="w-4 h-4 text-white" />,
        },
        {
          name: "Django",
          icon: <SiDjango className="w-4 h-4 text-[#092E20]" />,
        },
        {
          name: "RESTful APIs",
          icon: <BsFileEarmarkCode className="w-4 h-4 text-[#FF6C37]" />,
        },
        {
          name: "Axios",
          icon: <BsFileEarmarkCode className="w-4 h-4 text-[#5A29E4]" />,
        },
      ],
    },
    {
      icon: Cpu,
      title: "Machine Learning & Data Science",
      color: "text-orange-400",
      skills: [
        {
          name: "Scikit-learn",
          icon: <SiScikitlearn className="w-4 h-4 text-[#F7931E]" />,
        },
        {
          name: "Pandas",
          icon: <SiPandas className="w-4 h-4 text-[#150458]" />,
        },
        {
          name: "Matplotlib",
          icon: <BsFileEarmarkCode className="w-4 h-4 text-[#11557C]" />,
        },
        {
          name: "Seaborn",
          icon: <BsFileEarmarkCode className="w-4 h-4 text-[#5B8CFF]" />,
        },
      ],
    },
    {
      icon: Database,
      title: "Databases",
      color: "text-pink-400",
      skills: [
        {
          name: "MongoDB",
          icon: <SiMongodb className="w-4 h-4 text-[#47A248]" />,
        },
        { name: "MySQL", icon: <SiMysql className="w-4 h-4 text-[#4479A1]" /> },
      ],
    },
    {
      icon: GitBranch,
      title: "Tools & Version Control",
      color: "text-yellow-400",
      skills: [
        { name: "Git", icon: <FaGitAlt className="w-4 h-4 text-[#F05032]" /> },
        { name: "GitHub", icon: <FaGitAlt className="w-4 h-4 text-white" /> },
        {
          name: "Hoppscotch",
          icon: <BsFileEarmarkCode className="w-4 h-4 text-[#31C48D]" />,
        },
        {
          name: "npm/yarn",
          icon: <BsFileEarmarkCode className="w-4 h-4 text-[#CB3837]" />,
        },
        {
          name: "VS Code",
          icon: <TbBrandVscode className="w-4 h-4 text-[#007ACC]" />,
        },
        {
          name: "Premiere Pro",
          icon: <SiAdobepremierepro className="w-4 h-4 text-[#9999FF]" />,
        },
        {
          name: "Blender",
          icon: <SiBlender className="w-4 h-4 text-[#F5792A]" />,
        },
        { name: "Canva", icon: <SiCanva className="w-4 h-4 text-[#00C4CC]" /> },
      ],
    },
  ];

  return (
    <main className="pt-15 lg:pt-0 text-white min-h-screen bg-[#04081A] relative">
      {/* Grid Background */}
      <div className="absolute inset-0 pointer-events-none bg-grid-pattern opacity-20"></div>

      <section className="container relative z-10 px-4 mx-auto py-11">
        <div className="flex items-center justify-center ">
          <IconCloudDemo />
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              icon={category.icon}
              title={category.title}
              skills={category.skills}
              color={category.color}
            />
          ))}
        </div>
      </section>
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .bg-grid-pattern {
          background-image: linear-gradient(
              to right,
              rgba(100, 100, 255, 0.1) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(100, 100, 255, 0.1) 1px,
              transparent 1px
            );
          background-size: 30px 30px;
        }
      `}</style>
    </main>
  );
};

export default SkillsSection;
