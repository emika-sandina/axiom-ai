import { useNavigate } from 'react-router-dom'
import Button from '../Button/Button'
import StepIndicator from '../StepIndicator/StepIndicator'
import './Navbar.css'

function Navbar({ variant = 'landing', currentStep = 1 }) {
  const navigate = useNavigate()
  const isLanding = variant === 'landing'

  return (
    <header className="navbar">
      <a className="navbar-brand" href="/" aria-label="Axiom AI home">
        <span className="brand-mark" aria-hidden="true">
          A
        </span>
        <span>Axiom AI</span>
      </a>
      {isLanding ? (
        <Button className="navbar-cta" onClick={() => navigate('/define-problem')}>
          Start Solving
        </Button>
      ) : (
        <StepIndicator currentStep={currentStep} />
      )}
    </header>
  )
}

export default Navbar
