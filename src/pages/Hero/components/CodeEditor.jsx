import { useEffect, useRef } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "@/assets/css/tomorrow.css";

const CodeEditor = ({ code, setCode, output, runCode, isRunning, resetCode, clearOutput }) => {
  const codeRef = useRef(null);

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current);
    }
  }, [code]);

  return (
    <div className="w-full lg:w-1/2 animate__animated animate__fadeInDown animate__delay-0.1s">
      <div className="gradient-border">
        <div className="code-window bg-[#091121]">
          <div className="flex items-center justify-between p-4 window-header">
            <div className="flex items-center">
              <div className="bg-red-500 window-dot"></div>
              <div className="bg-yellow-500 window-dot"></div>
              <div className="bg-green-500 window-dot"></div>
              <span className="flex items-center gap-2 ml-2 text-sm text-gray-400">
                <i className="fas fa-code"></i>
                profile.js
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={resetCode}
                className="px-3 py-1 text-xs text-gray-400 transition-colors border border-gray-600 rounded hover:bg-gray-700/50"
                title="Reset Code"
              >
                <i className="mr-1 fas fa-redo"></i>
                Reset
              </button>
              <button
                onClick={runCode}
                disabled={isRunning}
                className="px-3 py-1 text-xs text-white transition-colors bg-green-600 rounded hover:bg-green-700 disabled:opacity-50"
                title="Run Code"
              >
                <i
                  className={`fas fa-play mr-1 ${isRunning ? "fa-spin" : ""}`}
                ></i>
                {isRunning ? "Running..." : "Run"}
              </button>
            </div>
          </div>

          {/* Editable Code Area */}
          <div className="p-4 overflow-auto max-h-80 lg:max-h-96">
            <pre className="language-javascript">
              <code
                ref={codeRef}
                className="language-javascript"
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => setCode(e.target.textContent || "")}
                style={{
                  outline: "none",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {code}
              </code>
            </pre>
          </div>

          {/* Output Section */}
          {output && (
            <div className="border-t border-gray-700">
              <div className="flex items-center justify-between p-3 bg-gray-800/50">
                <span className="text-sm text-gray-400">
                  <i className="mr-2 fas fa-terminal"></i>
                  Output
                </span>
                <button
                  onClick={clearOutput}
                  className="text-xs text-gray-400 transition-colors hover:text-white"
                >
                  <i className="mr-1 fas fa-times"></i>
                  Clear
                </button>
              </div>
              <div className="console-output">
                <pre className="font-mono text-sm">
                  {output.split("\n").map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.includes("✅") || line.includes("🚀")
                          ? "console-success"
                          : line.includes("❌")
                          ? "console-error"
                          : "console-log"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </pre>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="p-3 border-t border-gray-700 bg-gray-800/30">
            <p className="text-xs text-gray-400">
              <i className="mr-1 fas fa-info-circle"></i>
              You can edit the code and click "Run" to execute it. Try
              modifying the profile object!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
