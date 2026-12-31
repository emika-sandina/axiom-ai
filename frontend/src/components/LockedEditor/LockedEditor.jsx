import { useNavigate } from "react-router-dom";
import "./LockedEditor.css";

function LockedEditor({ isUnlocked, problem, approach, feedback }) {
  const navigate = useNavigate();

  const handleStartCoding = () => {
    navigate("/code", {
      state: {
        problem,
        approach,
        difficulty: feedback?.difficulty,
        coreConcepts: feedback?.coreConcepts || [],
        expectedLogicSteps: feedback?.expectedLogicSteps || [],
      },
    });
  };

  return (
    <section className={`locked-editor ${isUnlocked ? "is-unlocked" : ""}`}>
      <div className="locked-editor__chrome">
        <span />
        <span />
        <span />
      </div>
      <pre aria-hidden="true">{`function solve(input) {
  // Editor unlocks when logic score reaches 7+
  const plan = buildFromReasoning(input);
  return implement(plan);
}`}</pre>
      {!isUnlocked && (
        <div className="locked-editor__overlay">
          <div className="locked-editor__icon" aria-hidden="true">
            <span />
          </div>
          <strong>EDITOR LOCKED</strong>
        </div>
      )}
      {isUnlocked && (
        <div className="locked-editor__unlock-actions">
          <button
            type="button"
            className="locked-editor__button"
            onClick={handleStartCoding}
          >
            Start Coding
          </button>
        </div>
      )}
    </section>
  );
}

export default LockedEditor;
