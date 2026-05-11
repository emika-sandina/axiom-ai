import { useState } from "react";
import "./DefineProblem.css";
import Navbar from "../../components/Navbar/Navbar";
import ProblemInputCard from "../../components/ProblemInputCard/ProblemInputCard";

function DefineProblemPage() {
  const [problem, setProblem] = useState("");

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

          <ProblemInputCard problem={problem} setProblem={setProblem} />
        </div>
      </section>
    </main>
  );
}

export default DefineProblemPage;
