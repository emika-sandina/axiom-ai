import "./LockedEditor.css";

function LockedEditor({ isUnlocked }) {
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
    </section>
  );
}

export default LockedEditor;
