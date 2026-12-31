import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DefineProblem.css";
import Navbar from "../../components/Navbar/Navbar";
import ProblemInputCard from "../../components/ProblemInputCard/ProblemInputCard";
import { VALIDATE_PROBLEM_ENDPOINT } from "../../config/api";

const CHECK_FAILED_MESSAGE =
  "We couldn't check your question. Please try again.";
const NOT_CODING_QUESTION_MESSAGE =
  "This doesn't look like a coding question. Describe a programming problem to continue.";

function DefineProblemPage() {
  const [problem, setProblem] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [error, setError] = useState("");
  const requestRef = useRef(null);
  const navigate = useNavigate();

  // Cancel a pending check on leave so it can't redirect the user later
  useEffect(() => () => requestRef.current?.abort(), []);

  async function handleAnalyzeProblem(event) {
    event.preventDefault();

    const trimmedProblem = problem.trim();

    if (!trimmedProblem || isChecking) {
      return;
    }

    const controller = new AbortController();
    requestRef.current = controller;
    setIsChecking(true);
    setError("");

    try {
      const response = await fetch(VALIDATE_PROBLEM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ problem: trimmedProblem }),
        signal: controller.signal,
      });

      if (!response.ok) {
        setError(CHECK_FAILED_MESSAGE);
        return;
      }

      const data = await response.json();

      if (data.valid !== true) {
        setError(data.reason || NOT_CODING_QUESTION_MESSAGE);
        return;
      }

      navigate("/approach", {
        state: {
          problem: trimmedProblem,
        },
      });
    } catch {
      if (!controller.signal.aborted) {
        setError(CHECK_FAILED_MESSAGE);
      }
    } finally {
      setIsChecking(false);
    }
  }

  return (
    <main className="app-shell">
      <div className="background-effects" aria-hidden="true">
        <span className="orb orb-one" />
        <span className="orb orb-two" />
        <span className="orb orb-three" />
      </div>

      <Navbar variant="workflow" currentStep={1} />

      <section className="define-page">
        <div className="define-page__content">
          <div className="define-page__intro">
            <span className="define-page__eyebrow">Workflow step 01</span>
            <h1>Define the Problem</h1>
            <p>
              Paste your coding challenge or describe a problem you want to
              solve.
            </p>
          </div>

          <ProblemInputCard
            problem={problem}
            error={error}
            isChecking={isChecking}
            onProblemChange={(nextProblem) => {
              setProblem(nextProblem);
              if (error) setError("");
            }}
            onSubmit={handleAnalyzeProblem}
          />
        </div>
      </section>
    </main>
  );
}

export default DefineProblemPage;
