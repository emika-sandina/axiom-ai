import './GradientButton.css'

function GradientButton({ children, className = '', ...props }) {
  return (
    <button className={`gradient-button ${className}`.trim()} {...props}>
      <span>{children}</span>
    </button>
  )
}

export default GradientButton
