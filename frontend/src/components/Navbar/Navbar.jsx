import Button from '../Button/Button'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar-brand" href="/" aria-label="Axiom AI home">
        <span className="brand-mark" aria-hidden="true">
          A
        </span>
        <span>Axiom AI</span>
      </a>
      <Button className="navbar-cta">Start Solving</Button>
    </header>
  )
}

export default Navbar
