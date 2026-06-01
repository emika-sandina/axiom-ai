import "./AIExtractionCard.css";

function AIExtractionCard({ feedback }) {
  const concepts = Array.isArray(feedback?.coreConcepts) ? feedback.coreConcepts : [];
  const steps = Array.isArray(feedback?.expectedLogicSteps) ? feedback.expectedLogicSteps : [];
  const hasExtraction = concepts.length > 0 || steps.length > 0;

  return (
    <article className="approach-card ai-extraction">
      <div className="approach-card__header">
        <h2>AI EXTRACTION</h2>
        <span className={`ai-extraction__pulse ${hasExtraction ? "is-ready" : ""}`} />
      </div>

      {hasExtraction ? (
        <>
          <div className="ai-extraction__section">
            <span className="ai-extraction__label">Core Concepts</span>
            <div className="concept-tags">
              {concepts.map((concept) => (
                <span className="concept-tag" key={concept}>
                  {concept}
                </span>
              ))}
            </div>
          </div>

          <div className="ai-extraction__section">
            <span className="ai-extraction__label">Expected Logic Steps</span>
            <ul className="logic-steps">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <p className="ai-extraction__empty">
          Concepts, difficulty, and expected logic steps will be extracted after evaluation.
        </p>
      )}
    </article>
  );
}

export default AIExtractionCard;
