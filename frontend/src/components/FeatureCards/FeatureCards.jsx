import './FeatureCards.css'

const features = [
  {
    title: 'Explain Before Coding',
    description: 'Users must explain their approach before unlocking the editor.',
    symbol: '01',
  },
  {
    title: 'AI Feedback Loops',
    description: 'Get iterative AI feedback until your reasoning and code improve.',
    symbol: '02',
  },
  {
    title: 'Progressive Learning',
    description: 'Unlock progression through structured thinking and cleaner implementations.',
    symbol: '03',
  },
]

function FeatureCards() {
  return (
    <section className="features-section" aria-label="Axiom AI features">
      <div className="feature-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <div className="feature-accent" aria-hidden="true">
              {feature.symbol}
            </div>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default FeatureCards
