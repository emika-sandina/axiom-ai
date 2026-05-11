import heroLayer from '../../assets/hero.png'
import Button from '../Button/Button'
import './HeroSection.css'

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-visual" aria-hidden="true">
        <img src={heroLayer} alt="" />
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-spark" aria-hidden="true" />
          AI-Guided Problem Solving
        </div>

        <h1>
          Train your thinking
          <span>
            <em>before</em> your coding.
          </span>
        </h1>

        <p>
          An AI-powered coding mentor that forces you to think through your solution before
          writing code. Improve problem-solving, code quality, and engineering mindset.
        </p>

        <div className="hero-actions" aria-label="Primary actions">
          <Button>Start Solving</Button>
          <Button variant="secondary">See Workflow</Button>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
