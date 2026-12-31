import GradientButton from "../GradientButton/GradientButton";
import "./ProblemInputCard.css";

function ProblemInputCard({
  problem,
  error,
  isChecking,
  onProblemChange,
  onSubmit,
}) {
  return (
    <form className="problem-card" onSubmit={onSubmit}>
      <label className="problem-card__label" htmlFor="problem-input">
        Problem statement
      </label>

      <textarea
        id="problem-input"
        className="problem-card__textarea"
        placeholder="e.g. Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target..."
        value={problem}
        onChange={(e) => onProblemChange(e.target.value)}
        readOnly={isChecking}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "problem-error" : undefined}
      />

      {error && (
        <p id="problem-error" className="problem-card__error" role="alert">
          {error}
        </p>
      )}

      <div className="problem-card__actions">
        <span className="problem-card__markdown">
          <span aria-hidden="true">#</span>
          Markdown supported
        </span>
        <GradientButton type="submit" disabled={!problem.trim() || isChecking}>
          {isChecking ? "Checking..." : "Analyze Problem"}
        </GradientButton>
      </div>
    </form>
  );
}

export default ProblemInputCard;
