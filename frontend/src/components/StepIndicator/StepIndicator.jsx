import './StepIndicator.css'

const steps = ['Define', 'Reason', 'Code']

function StepIndicator({ currentStep = 1 }) {
  return (
    <div className="step-indicator" aria-label="Workflow progress">
      {steps.map((step, index) => (
        <div className="step-indicator__item" key={step}>
          <span
            className={`step-indicator__circle ${index + 1 === currentStep ? 'is-active' : ''}`}
            aria-current={index + 1 === currentStep ? 'step' : undefined}
          >
            {index + 1}
          </span>
          {index < steps.length - 1 && <span className="step-indicator__line" aria-hidden="true" />}
        </div>
      ))}
    </div>
  )
}

export default StepIndicator
