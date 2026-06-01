import "./ProblemCard.css";

function ProblemCard({ problem, difficulty }) {
  return (
    <article className="approach-card problem-summary">
      <div className="approach-card__header">
        <h2>PROBLEM STATEMENT</h2>
        {difficulty && <span className="difficulty-badge">{difficulty}</span>}
      </div>
      <p>{problem || "Problem statement will appear here once it is passed from the previous step."}</p>
    </article>
  );
}

export default ProblemCard;
