import { useState } from "react";

const initialCode = `const profile = {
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

// Try running: profile.hireable()
// Or: profile.skills.length
// Or: console.log(profile.name)`;

export const useCodeRunner = () => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const runCode = () => {
    setIsRunning(true);
    setOutput("");

    try {
      // Create a safe execution environment
      const logs = [];
      const originalConsoleLog = console.log;
      console.log = (...args) => {
        logs.push(
          args
            .map((arg) =>
              typeof arg === "object"
                ? JSON.stringify(arg, null, 2)
                : String(arg)
            )
            .join(" ")
        );
      };

      // Execute the code
      const fullCode = "
      " +
      code +
        "\n        // Auto-execute hireable function if it exists\n        if (typeof profile !== 'undefined' && typeof profile.hireable === 'function') {
      console.log('🚀 Profile Analysis:');
      console.log('Name:', profile.name);
      console.log('Title:', profile.title);
      console.log('Skills:', profile.skills.length + ' technologies');
      console.log('Hireable:', profile.hireable());
      console.log('Experience:', profile.yearsOfExperience + ' years');
      console.log('📍', profile.location);
    }
      ";

    // Use Function constructor for safer execution
    try {
      const result = new Function(fullCode)();
      if (result !== undefined) {
        logs.push(String(result));
      }
    } catch (e) {
      logs.push(`Error: ${e.message}`);
    }

    // Restore original console.log
    console.log = originalConsoleLog;

    // Display output
    if (logs.length > 0) {
      setOutput(logs.join("\n"));
    } else {
      setOutput("✅ Code executed successfully! (No output)");
    }
  } catch (error) {
    setOutput(`❌ Execution Error: ${error.message}`);
  } finally {
    setIsRunning(false);
  }
};

const clearOutput = () => {
  setOutput("");
};

const resetCode = () => {
  setCode(initialCode);
  setOutput("");
};

return {
  code,
  setCode,
  output,
  isRunning,
  runCode,
  clearOutput,
  resetCode,
};
};
