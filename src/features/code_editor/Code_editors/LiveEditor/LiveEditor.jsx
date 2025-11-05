import React, { useEffect, useState, useRef } from "react";
import MonacoEditor from "@monaco-editor/react";
import { io } from "socket.io-client";
import "./LiveEditor.css";

export const LiveEditor = () => {
  const [socket, setSocket] = useState(null);
  const [code, setCode] = useState("// Start Coding Here");
  const [output, setOutput] = useState("");
  const [language, setLanguage] = useState("cpp");
  const [problemWidth, setProblemWidth] = useState(50);
  const problemPanelRef = useRef(null);

  useEffect(() => {
    const newSocket = io("http://192.168.0.108:8000");
    setSocket(newSocket);

    newSocket.on("codeUpdate", (newCode) => {
      setCode(newCode);
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const handleCodeChange = (value) => {
    setCode(value);
    if (socket) {
      socket.emit("codeChange", value);
    }
  };

  const handleRunCode = () => {
    let outputContent = "";
    try {
      eval(code);
    } catch (error) {
      outputContent += `Error: ${error.message}\n`;
    } finally {
      setOutput(outputContent.trim());
    }
  };

  const handleResizeStart = (e) => {
    e.preventDefault();
    document.addEventListener("mousemove", handleResizing);
    document.addEventListener("mouseup", handleResizeEnd);
  };

  const handleResizing = (e) => {
    const containerWidth = problemPanelRef.current.parentElement.offsetWidth;
    const newProblemWidth = (e.clientX / containerWidth) * 100;
    if (newProblemWidth > 10 && newProblemWidth < 90) {
      setProblemWidth(newProblemWidth);
    }
  };

  const handleResizeEnd = () => {
    document.removeEventListener("mousemove", handleResizing);
    document.removeEventListener("mouseup", handleResizeEnd);
  };

  return (
    <div className="editor-wrapper">
      <div className="main-content">
        {/* Problem Panel */}
        <div
          className="problem-panel"
          ref={problemPanelRef}
          style={{ width: `${problemWidth}%` }}
        >
          <h2 className="problem-title">Remove Duplicates from Sorted List</h2>
          <p className="problem-description">
            You are given the head of a <strong>non-empty</strong> sorted linked
            list where the value of the i<sup>th</sup> node will be A
            <sub>i</sub>.
          </p>
          <p className="problem-description">
            Your task is to delete all duplicates such that each element
            appears only once and return the sorted linked list.
          </p>
          <h3 className="section-title">Input:</h3>
          <ul className="problem-list">
            <li>
              First line contains T, the number of test cases. Then the test
              cases follow.
            </li>
            <li>The first line contains one integer N — the length of the linked list.</li>
            <li>The second line contains N space-separated integers A₁, A₂, ... Aₙ.</li>
          </ul>
          <h3 className="section-title">Note:</h3>
          <p className="problem-description">For Java language, you need to:</p>
          <div className="code-block">Node removeDuplicates(Node head)</div>
        </div>

        {/* Resizing Handle */}
        <div
          className="resize-handle"
          onMouseDown={handleResizeStart}
          style={{ left: `${problemWidth}%` }}
        />

        {/* Editor Panel */}
        <div className="editor-panel" style={{ width: `${100 - problemWidth}%` }}>
          <div className="language-bar">
            <select
              className="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="cpp">C++</option>
              <option value="java">Java</option>
              <option value="python">Python</option>
              <option value="javascript">JavaScript</option>
            </select>
          </div>

          <div className="monaco-container">
            <MonacoEditor
              height="50vh"
              language={language}
              theme="vs-dark"
              value={code}
              onChange={handleCodeChange}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineHeight: 21,
                padding: { top: 10 },
              }}
            />
          </div>

          <div className="editor-controls">
            <button onClick={handleRunCode} className="btn btn-run">
              Run
            </button>
          </div>

          <div className="output-section">
            <h4 className="output-title">Output:</h4>
            <pre className="output-content">{output}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};
