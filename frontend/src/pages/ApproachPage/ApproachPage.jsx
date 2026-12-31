import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import ProblemCard from "../../components/ProblemCard/ProblemCard";
import AIExtractionCard from "../../components/AIExtractionCard/AIExtractionCard";
import ApproachEditor from "../../components/ApproachEditor/ApproachEditor";
import FeedbackCard from "../../components/FeedbackCard/FeedbackCard";
import LockedEditor from "../../components/LockedEditor/LockedEditor";
import { REVIEW_ENDPOINT } from "../../config/api";
import "./ApproachPage.css";

function ApproachPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const problem = location.state?.problem?.trim() || "";
  const [approach, setApproach] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const draftingStatus = useMemo(() => {
    if (!approach.trim()) {
      return "Waiting for logic draft";
    }

    return `${approach.trim().split(/\s+/).length} words drafted`;
  }, [approach]);

  const isEditorUnlocked = Number(feedback?.score) >= 7;

  async function handleEvaluate() {
    if (!problem) {
      setError(
        "Problem statement is missing. Return to Define Problem and submit it again.",
      );
      return;
    }

    if (!approach.trim()) {
      setError("Explain your approach before requesting an AI review.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(REVIEW_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          problem,
          approach: approach.trim(),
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
        throw new Error(data.error || "AI review failed. Please try again.");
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
  }

  return (
    <main className="app-shell approach-shell">
      <div className="background-effects" aria-hidden="true">
        <span className="orb orb-one" />
        <span className="orb orb-two" />
        <span className="orb orb-three" />
      </div>

      <Navbar variant="workflow" currentStep={2} />

      <section className="approach-page">
        <div className="approach-page__header">
          <span className="approach-page__eyebrow">Workflow step 02</span>
          <div>
            <h1>Explain Approach</h1>
            <p>
              Turn the problem into clear reasoning before moving into code.
            </p>
          </div>
        </div>

        {!problem && (
          <div className="approach-page__notice">
            No problem was passed to this step.
            <button type="button" onClick={() => navigate("/define-problem")}>
              Define Problem
            </button>
          </div>
        )}

        <div className="approach-layout">
          <aside className="approach-sidebar">
            <ProblemCard problem={problem} difficulty={feedback?.difficulty} />
            <AIExtractionCard feedback={feedback} />
          </aside>

          <div className="approach-main">
            <ApproachEditor
              approach={approach}
              draftingStatus={draftingStatus}
              error={error}
              isLoading={isLoading}
              onApproachChange={(value) => {
                setApproach(value);
                if (error) setError("");
              }}
              onEvaluate={handleEvaluate}
            />
            {feedback && <FeedbackCard feedback={feedback} />}
            <LockedEditor
              isUnlocked={isEditorUnlocked}
              problem={problem}
              approach={approach}
              feedback={feedback}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default ApproachPage;
