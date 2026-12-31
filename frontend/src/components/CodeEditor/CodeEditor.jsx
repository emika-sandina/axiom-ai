import { useState, useEffect } from "react";
import "./CodeEditor.css";

const LANGUAGE_TEMPLATES = {
  javascript: `function solution() {

}`,
  python: `def solution():

    pass`,
  java: `public class Solution {

}`,
  cpp: `class Solution {

};`,
  csharp: `public class Solution {

}`,
  typescript: `function solution(): void {

}`,
};

const LANGUAGE_DISPLAY_MAP = {
  javascript: "JavaScript",
  python: "Python",
  java: "Java",
  cpp: "C++",
  csharp: "C#",
  typescript: "TypeScript",
};

function CodeEditor({
  code,
  language,
  isLoading,
  error,
  onCodeChange,
  onLanguageChange,
  onReview,
}) {
  const [hasUserCode, setHasUserCode] = useState(false);

  useEffect(() => {
    if (!hasUserCode) {
      onCodeChange(LANGUAGE_TEMPLATES[language] || "");
    }
  }, [language, hasUserCode, onCodeChange]);

  const handleCodeChange = (e) => {
    setHasUserCode(true);
    onCodeChange(e.target.value);
  };

  const handleLanguageChange = (e) => {
    const newLanguage = e.target.value;
    onLanguageChange(newLanguage);
    setHasUserCode(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      setHasUserCode(true);

      const textarea = e.target;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;

      // Insert tab character (2 spaces for consistency)
      const newCode = code.substring(0, start) + "  " + code.substring(end);
      onCodeChange(newCode);

      // Move cursor after the inserted tab
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }, 0);
    }
  };

  return (
    <section className="code-editor">
      <div className="code-editor__header">
        <div>
          <span className="code-editor__kicker">Code Console</span>
          <h2>Implement Your Solution</h2>
        </div>
        <span className="code-editor__status-dot" aria-hidden="true" />
      </div>

      <div className="code-editor__controls">
        <div className="language-selector">
          <label htmlFor="language-select">Language</label>
          <select
            id="language-select"
            value={language}
            onChange={handleLanguageChange}
            className="language-select__dropdown"
          >
            {Object.entries(LANGUAGE_DISPLAY_MAP).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <textarea
        className="code-editor__textarea"
        value={code}
        onChange={handleCodeChange}
        onKeyDown={handleKeyDown}
        placeholder="Write your solution here. Follow best practices for syntax, readability, and efficiency..."
        spellCheck="false"
      />

      {error && <p className="code-editor__error">{error}</p>}

      <div className="code-editor__actions">
        <button
          className="code-editor__button"
          onClick={onReview}
          disabled={isLoading}
          type="button"
        >
          {isLoading ? "Reviewing..." : "Review Code"}
        </button>
      </div>
    </section>
  );
}

export default CodeEditor;
