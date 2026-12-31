import { useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import CodeEditor from "../../components/CodeEditor/CodeEditor";
import { CODE_REVIEW_ENDPOINT } from "../../config/api";
import "./CodePage.css";

function CodePage() {
  const location = useLocation();
  const navigate = useNavigate();

  const problem = location.state?.problem?.trim() || "";
  const approach = location.state?.approach?.trim() || "";
  const difficulty = location.state?.difficulty || "";
  const coreConcepts = location.state?.coreConcepts || [];
  const expectedLogicSteps = location.state?.expectedLogicSteps || [];

  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [feedback, setFeedback] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleReviewCode = useCallback(async () => {
    if (!problem) {
      setError("Problem statement is missing. Return to Define Problem.");
      return;
    }

    if (!approach) {
      setError("Approach is missing. Return to Explain Approach.");
      return;
    }

    if (!code.trim()) {
      setError("Write some code before requesting a review.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(CODE_REVIEW_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          problem,
          approach,
          code: code.trim(),
          language,
        }),
      });

      const responseText = await response.text();
      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        throw new Error("The review service returned an unreadable response.");
      }

      if (!response.ok) {
        throw new Error(data.error || "Code review failed. Please try again.");
      }

      setFeedback(data);
    } catch (requestError) {
      setError(
        requestError.message ||
          "Unable to reach the review service. Make sure the backend is running on port 5000.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [problem, approach, code, language]);

  return (
    <main className="app-shell code-shell">
      <div className="background-effects" aria-hidden="true">
        <span className="orb orb-one" />
        <span className="orb orb-two" />
        <span className="orb orb-three" />
      </div>

      <Navbar variant="workflow" currentStep={3} />

      <section className="code-page">
        <div className="code-page__header">
          <span className="code-page__eyebrow">Workflow step 03</span>
          <div>
            <h1>Write Code</h1>
            <p>
              Implement your logic and get AI feedback on correctness and best
              practices.
            </p>
          </div>
        </div>

        {!problem && (
          <div className="code-page__notice">
            No problem was passed to this step.
            <button type="button" onClick={() => navigate("/define-problem")}>
              Define Problem
            </button>
          </div>
        )}

        <div className="code-layout">
          <div className="code-main">
            <CodeEditor
              code={code}
              language={language}
              isLoading={isLoading}
              error={error}
              onCodeChange={setCode}
              onLanguageChange={setLanguage}
              onReview={handleReviewCode}
            />
          </div>

          <aside className="code-sidebar">
            <article className="code-card goal-card">
              <div className="code-card__header">
                <h3>Goal</h3>
              </div>
              <p className="code-card__content">
                {problem || "Problem statement will appear here."}
              </p>
            </article>

            <article className="code-card approach-card">
              <div className="code-card__header">
                <h3>Your Approach</h3>
              </div>
              <p className="code-card__content">
                {approach || "Approach will appear here."}
              </p>
              {difficulty && (
                <span className="difficulty-badge">{difficulty}</span>
              )}
            </article>

            <article className="code-card ai-review-card">
              <div className="code-card__header">
                <h3>AI Review</h3>
              </div>

              {!feedback ? (
                <p className="code-card__empty">
                  Run your code to get AI feedback on correctness, readability,
                  and best practices.
                </p>
              ) : (
                <div className="review-content">
                  <div className="review-score">
                    <span>Score</span>
                    <strong>{feedback.score} / 10</strong>
                  </div>

                  <div className="review-section">
                    <p className="review-feedback">{feedback.feedback}</p>
                  </div>

                  {feedback.strengths && feedback.strengths.length > 0 && (
                    <div className="review-section">
                      <h4>Strengths</h4>
                      <ul>
                        {feedback.strengths.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {feedback.missing && feedback.missing.length > 0 && (
                    <div className="review-section">
                      <h4>Missing</h4>
                      <ul>
                        {feedback.missing.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {feedback.improvements &&
                    feedback.improvements.length > 0 && (
                      <div className="review-section">
                        <h4>Improvements</h4>
                        <ul>
                          {feedback.improvements.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              )}
            </article>
          </aside>
        </div>
      </section>
    </main>
  );
}

export default CodePage;
