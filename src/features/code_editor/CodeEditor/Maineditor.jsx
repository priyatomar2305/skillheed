import React from "react";
import CodeEditor from "./CodeEditor";
import "./codeeditor.css";
export const Maineditor = () => {
  return (
    <div>
      <div className="container-fluid code-container" >
        <CodeEditor />
      </div>
    </div>
  );
};
