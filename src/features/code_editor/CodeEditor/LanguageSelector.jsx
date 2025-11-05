import { useState } from "react";
import { LANGUAGE_VERSIONS } from "./constants";
import "./CodeEditorMain.css";

const languages = Object.entries(LANGUAGE_VERSIONS);

const LanguageSelector = ({ language, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-3 flex items-center">
      <h6 className="text-white mr-2 max-[425px]:hidden">Language:</h6>
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-4 py-2 capitalize text-[12px] border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition"
        >
          {language}
        </button>
        {isOpen && (
          <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md overflow-hidden z-10">
            {languages.map(([lang, version]) => (
              <button
                key={lang}
                onClick={() => {
                  onSelect(lang);
                  setIsOpen(false);
                }}
                className={`w-full capitalize text-left px-4 py-2 hover:bg-gray-200 text-black ${
                  lang === language ? "bg-gray-300" : ""
                }`}
              >
                {lang} <span className="text-gray-500 text-sm">({version})</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LanguageSelector;
