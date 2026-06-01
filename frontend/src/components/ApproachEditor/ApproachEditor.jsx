import GradientButton from "../GradientButton/GradientButton";
import "./ApproachEditor.css";

function ApproachEditor({
  approach,
  draftingStatus,
  error,
  isLoading,
  onApproachChange,
  onEvaluate,
}) {
  return (
    <section className="approach-editor approach-card">
      <div className="approach-editor__top">
        <div>
          <span className="approach-editor__kicker">Reasoning Console</span>
          <h2>Explain Your Approach</h2>
        </div>
        <span className="approach-editor__status-dot" aria-hidden="true" />
      </div>

      <textarea
        className="approach-editor__textarea"
        value={approach}
        onChange={(event) => onApproachChange(event.target.value)}
        placeholder="Type your approach here. Focus on logic, data structures, and time/space complexity before writing syntax..."
      />

      {error && <p className="approach-editor__error">{error}</p>}

      <div className="approach-editor__actions">
        <span>{isLoading ? "Evaluating reasoning graph..." : draftingStatus}</span>
        <GradientButton type="button" onClick={onEvaluate} disabled={isLoading}>
          {isLoading ? "Evaluating..." : "Evaluate Logic"}
        </GradientButton>
      </div>
    </section>
  );
}

export default ApproachEditor;
