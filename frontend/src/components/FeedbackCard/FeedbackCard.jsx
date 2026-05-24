import "./FeedbackCard.css";

function FeedbackCard({ feedback }) {
  const missing = Array.isArray(feedback.missing) ? feedback.missing : [];
  const improvements = Array.isArray(feedback.improvements) ? feedback.improvements : [];
  const passed = feedback.passed || Number(feedback.score) >= 7;

  return (
    <section className={`feedback-card ${passed ? "is-passed" : "is-failed"}`}>
      <div className="feedback-card__score">
        <span>Logic Score</span>
        <strong>{feedback.score}/10</strong>
      </div>

      <div className="feedback-card__content">
        <div className="feedback-card__panel">
          <h3>AI Feedback</h3>
          <p>{feedback.feedback || "No feedback returned."}</p>
        </div>

        <div className="feedback-card__grid">
          <div className="feedback-card__panel">
            <h3>Missing Concepts</h3>
            {missing.length > 0 ? (
              <ul>
                {missing.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>No missing concepts detected.</p>
            )}
          </div>

          <div className="feedback-card__panel">
            <h3>Suggested Improvements</h3>
            {improvements.length > 0 ? (
              <ul>
                {improvements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>No additional improvements returned.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeedbackCard;
