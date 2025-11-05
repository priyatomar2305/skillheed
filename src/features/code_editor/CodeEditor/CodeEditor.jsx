import { useEffect, useRef, useState } from "react";
import { Editor } from "@monaco-editor/react";
import LanguageSelector from "./LanguageSelector";
import { CODE_SNIPPETS } from "./constants";
import Output from "./Output";
import { executeCode } from "./api";
import "./CodeEditorMain.css";
import { IoMenu, IoClose } from "react-icons/io5";
import { AlignJustify, X } from "lucide-react";

const CodeEditor = ({ handleToggle, isOpen, solutionChange, data }) => {
  const editorRef = useRef();
  const [value, setValue] = useState("");
  const [socket, setSocket] = useState(null);
  const [language, setLanguage] = useState("javascript");
  const [output, setOutput] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const handleOutPutDivShow = () => {
    setIsVisible(!isVisible);
  };

  const handleOutPutDivHide = () => {
    setTimeout(() => {
      setIsVisible(isVisible);
    }, 5000);
  };

  const runCode = async () => {
    handleOutPutDivShow();
    const sourceCode = editorRef.current.getValue();
    if (!sourceCode) return;
    try {
      setIsLoading(true);
      const { run: result } = await executeCode(language, sourceCode);
      setOutput(result.output.split("\n"));
      result.stderr ? setIsError(true) : setIsError(false);
    } catch (error) {
      alert("An error occurred: " + (error.message || "Unable to run code"));
    } finally {
      setIsLoading(false);
      handleOutPutDivHide();
    }
  };

  const onMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
  };

  const onSelect = (language) => {
    setLanguage(language);
    setValue(CODE_SNIPPETS[language]);
  };

  const handleEditorChange = (value) => {
    setValue(value);
    solutionChange(value);
  };

  return (
      <div className="Code-Editor-container h-[calc(100%-70px)] relative" theme="vs-dark ">
        <div className="code-editor-button d-flex justify-content-between align-items-center">
          <div className="flex items-center gap-2">
              <button
                onClick={handleToggle}
                className="p-1.5 bg-white text-black md:hidden rounded-sm  cursor-pointer shadow-orange-50"
              >
                {isOpen ? <X /> : <AlignJustify />}
              </button>
          <LanguageSelector language={language} onSelect={onSelect} />
          </div>
          <div className="d-flex align-items-center justify-content-end gap-2">
            <button
              disabled={isLoading}
              onClick={runCode}
              className="px-4 py-2 text-[12px] ml-4 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition disabled:opacity-50"
            >
              {isLoading ? (
                <div
                  className="inline-block h-5 w-5 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"
                  role="status"
                >
                  <span className="sr-only">Loading...</span>
                </div>
              ) : (
                "Run Code"
              )}
            </button>
          </div>
        </div>
        <div className="Code-Editor-container input-output-box" >
          <Editor
            options={{
              minimap: {
                enabled: false,
              },
            }}
            height="100%"
            theme="vs-dark"
            language={language}
            defaultValue={CODE_SNIPPETS[language]}
            onMount={onMount}
            value={value}
            onChange={(value) => handleEditorChange(value)}
          />
        </div>
        <div className={`Output-container bg-amber-200 w-full h-full ${isVisible ? "visible" : ""}`}>
          <Output
            editorRef={editorRef}
            language={language}
            isError={isError}
            output={output}
          />
        </div>
      </div>
  );
};

export default CodeEditor;
