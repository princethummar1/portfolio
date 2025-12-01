import SparklesText from "@/components/ui/sparkles-text";
import { FlipWords } from "@/components/ui/flip-words";

const HeroContent = () => {
    const words = [
        "Full-Stack Developer",
        "AI/ML Enthusiast",
        "3rd Year CSE Student",
        "Problem Solver",
    ];
    return (
        <div className="relative w-full mb-12 lg:w-1/2 lg:mb-0 lg:pr-8 animate__animated animate__fadeInLeft">
            {/* Decorative blurs */}
            <div className="absolute w-32 h-32 rounded-full -top-16 -left-16 bg-blue-500/10 blur-3xl lg:w-64 lg:h-64 lg:-top-20 lg:-left-20"></div>
            <div className="absolute w-32 h-32 rounded-full top-24 -right-16 bg-teal-500/10 blur-3xl lg:w-64 lg:h-64 lg:top-40 lg:-right-20"></div>

            {/* Welcome badge */}
            <div className="inline-flex items-center gap-2 px-3 py-2 mb-6 border rounded-full sm:px-4 bg-gray-800/50 backdrop-blur-sm border-gray-700/50 sm:mb-8 animate__animated animate__fadeInDown animate__delay-1s">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-gray-300 sm:text-sm">
                    Welcome to my portfolio
                </span>
            </div>

            {/* Name section */}
            <div className="relative mb-6 sm:mb-8">
                <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl xl:text-7xl">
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

            {/* Role badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 border sm:gap-3 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-r from-blue-500/10 to-teal-500/10 border-blue-500/20 sm:mb-8 backdrop-blur-sm animate__animated animate__fadeInUp animate__delay-1s">
                <i className="text-sm text-blue-400 fas fa-rocket animate-bounce sm:text-base"></i>
                <span>
                    <FlipWords
                        className={"text-lg sm:text-xl text-blue-400 font-medium"}
                        words={words}
                    />
                </span>
            </div>

            {/* Description */}
            <p className="max-w-2xl mb-8 text-lg text-gray-300 sm:text-xl animate__animated animate__fadeInUp animate__delay-1.5s">
                Motivated engineering student passionate about web development and AI/ML.
                I turn real-world problems into working solutions through product thinking
                and collaborative development.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-6 animate__animated animate__fadeInUp animate__delay-2s">
                <a
                    href="#projects"
                    className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-teal-400 p-0.5 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_2rem_-0.5rem_#60A5FA]"
                >
                    <span className="block w-full px-6 sm:px-8 py-3 sm:py-4 rounded-[11px] bg-gray-900 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-teal-400">
                        <span className="relative flex items-center justify-center gap-2 font-medium text-white">
                            <span>View Projects</span>
                            <i className="transition-all duration-300 transform fas fa-arrow-right group-hover:translate-x-1"></i>
                        </span>
                    </span>
                </a>

                <a
                    href="#contact"
                    className="group relative inline-flex items-center justify-center gap-3 p-0.5 rounded-xl bg-gradient-to-r from-gray-800 to-gray-700 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_2rem_-0.5rem_#60A5FA]"
                >
                    <span className="block w-full px-6 sm:px-8 py-3 sm:py-4 rounded-[11px] bg-gray-900 border border-gray-700/50 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-gray-800 group-hover:to-gray-700">
                        <span className="relative flex items-center justify-center gap-2 font-medium text-gray-300 group-hover:text-white">
                            <span>Get Resume</span>
                            <i className="transition-all duration-300 transform fas fa-envelope group-hover:rotate-12"></i>
                        </span>
                    </span>
                </a>
            </div>

            {/* Floating badges - Hidden on mobile */}
            <div className="hidden lg:block absolute left-[5.5rem] top-[2.3rem] animate-float-slow">
                <div className="px-4 py-2 text-purple-400 border rounded-lg bg-purple-500/10 backdrop-blur-sm border-purple-500/20">
                    <i className="fas fa-wand-magic-sparkles"></i>&nbsp;&nbsp;Web Development
                </div>
            </div>
            <div className="absolute hidden lg:block right-10 top-20 animate-float">
                <div className="px-4 py-2 text-blue-400 border rounded-lg bg-blue-500/10 backdrop-blur-sm border-blue-500/20">
                    <i className="fas fa-brain"></i>&nbsp;&nbsp;AI/ML
                </div>
            </div>
            <div className="hidden lg:block absolute top-[17rem] left-[70%] transform -translate-x-1/2 animate-float">
                <div className="px-4 py-2 border rounded-lg bg-amber-500/10 backdrop-blur-sm border-amber-500/20 text-amber-400">
                    <i className="fas fa-lightbulb"></i>&nbsp;&nbsp;Innovation
                </div>
            </div>
        </div>
    );
};

export default HeroContent;
